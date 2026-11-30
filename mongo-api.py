from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pymongo import MongoClient
import os
from datetime import datetime, timedelta, timezone
from typing import Optional

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"]
)

client = MongoClient(os.environ["MONGO_URI"])
db = client[os.environ["MONGO_DB"]]


@app.get("/")
def inicio():
    return {"estado": "API funcionando correctamente"}


# REQUERIMIENTOS DEL PASAJERO

# RF1
@app.post("/resenas")
def post_resena(datos: dict):
    if datos["calificacion"] < 1 or datos["calificacion"] > 5:
        return {"error": "La calificacion debe ser de 1 a 5"}
    
    ya_existe = db.resenas.find_one(
        {"id_viaje": datos["id_viaje"],
         "documento_pasajero": datos["documento_pasajero"]})
    if ya_existe:
        return {"error": "Ya reseñaste este viaje"}
    
    resena = {
        "id_viaje": datos["id_viaje"],
        "documento_conductor": datos["documento_conductor"],
        "nombre_conductor": datos["nombre_conductor"],
        "universidad_conductor": datos["universidad_conductor"],
        "localidad_origen": datos["localidad_origen"],
        "documento_pasajero": datos["documento_pasajero"],
        "nombre_pasajero": datos["nombre_pasajero"],
        "calificacion": datos["calificacion"],
        "comentario": datos["comentario"],
        "estado": "publicada",
        "destacada": False,
        "fecha_creacion": datetime.now(),
        "fecha_edicion": None,
        "respuesta": None,
        "eliminado": None
    }
    
    db.resenas.insert_one(resena)
    return {"mensaje": "Reseña guardada"}


# RF2
@app.put("/resenas/{id_viaje}/{documento_pasajero}")
def put_resena(id_viaje: int, documento_pasajero: str, datos: dict):
    filtro = {"id_viaje": id_viaje, "documento_pasajero": documento_pasajero}
    
    resena = db.resenas.find_one(filtro)
    
    if resena is None:
        return {"error": "Reseña no encontrada"}
    if resena["estado"] == "eliminada":
        return {"error": "La reseña fue eliminada"}
    
    db.resenas.update_one(
        filtro, {
            "$set": {
                "calificacion": datos["calificacion"],
                "comentario": datos["comentario"],
                "fecha_edicion": datetime.now()
                }})
    
    return {"mensaje": "Reseña editada"}


# RF3
@app.delete("/resenas/{id_viaje}/{documento_pasajero}")
def delete_resena(id_viaje: int, documento_pasajero: str):
    filtro = {"id_viaje": id_viaje, "documento_pasajero": documento_pasajero}
   
    db.resenas.update_one(
        filtro, {
            "$set": {
                "estado": "eliminada",
                "eliminado": {"por": "pasajero",
                "fecha": datetime.now()
                }}})
    
    return {"mensaje": "Reseña eliminada"}


# RF4 
@app.get("/conductores/{documento}/resenas")
def get_resenas_conductor(documento: str, orden: str = "fecha", pagina: int = 1):
    campo = "fecha_creacion"
    if orden == "calificacion":
        campo = "calificacion"
        
    resenas = db.resenas.find(
        {"documento_conductor": documento, 
         "estado": "publicada"}, 
        {"_id": 0}
        ).sort(campo, -1).skip((pagina - 1) * 10).limit(10)
    
    return list(resenas)


# RF5 
@app.get("/pasajeros/{documento}/resenas")
def get_historial_pasajero(documento: str):
    
    return list(db.resenas.find(
        {"documento_pasajero": documento}, 
        {"_id": 0})
                )


# REQUERIMIENTOS DEL CONDUCTOR

# RF6 
@app.post("/calificaciones")
def post_calificacion(datos: dict):
    if datos["calificacion"] < 1 or datos["calificacion"] > 5:
        return {"error": "La calificacion debe ser de 1 a 5"}
    
    ya_existe = db.calificaciones_pasajero.find_one(
        {"id_viaje": datos["id_viaje"], 
        "documento_pasajero": datos["documento_pasajero"]})
    
    if ya_existe:
        return {"error": "Ya calificaste a este pasajero en este viaje"}
    
    calificacion = {
        "id_viaje": datos["id_viaje"],
        "documento_conductor": datos["documento_conductor"],
        "nombre_conductor": datos["nombre_conductor"],
        "documento_pasajero": datos["documento_pasajero"],
        "nombre_pasajero": datos["nombre_pasajero"],
        "calificacion": datos["calificacion"],
        "comentario": datos.get("comentario"),
        "fecha_creacion": datetime.now()
    }
    
    db.calificaciones_pasajero.insert_one(calificacion)
    return {"mensaje": "Calificación guardada"}

@app.get("/pasajeros/{documento}/calificaciones")
def get_calificaciones_pasajero(documento: str):
    calificaciones = db.calificaciones_pasajero.find({"documento_pasajero": documento},
                                                     {"_id": 0}).sort("fecha_creacion", -1)
    return list(calificaciones)

# RF7 
@app.put("/resenas/{id_viaje}/{documento_pasajero}/respuesta")
def put_respuesta(id_viaje: int, documento_pasajero: str, datos: dict):
    filtro = {"id_viaje": id_viaje, "documento_pasajero": documento_pasajero}
    resena = db.resenas.find_one(filtro)
    
    if resena is None:
        return {"error": "Reseña no encontrada"}
    
    respuesta = {"texto": datos["texto"],
                "fecha_respuesta": datetime.now(),
                "fecha_edicion": None}
    
    if resena["respuesta"] is not None:
        respuesta["fecha_respuesta"] = resena["respuesta"]["fecha_respuesta"]
        respuesta["fecha_edicion"] = datetime.now()
    
    db.resenas.update_one(
        filtro, {
            "$set": {
                "respuesta": respuesta
                }})
    
    return {"mensaje": "Respuesta guardada"}


# RF8 
@app.put("/resenas/{id_viaje}/{documento_pasajero}/eliminar")
def put_eliminar_conductor(id_viaje: int, documento_pasajero: str, datos: dict):
    filtro = {"id_viaje": id_viaje, "documento_pasajero": documento_pasajero}
    
    db.resenas.update_one(
        filtro, {
            "$set": {
                "estado": "eliminada", 
                "eliminado": {"por": "conductor", 
                            "motivo": datos.get("motivo"),
                            "fecha": datetime.now()
                            }}})
    
    return {"mensaje": "Reseña eliminada"}


# RF9 
@app.get("/conductores/{documento}/resenas-recibidas")
def get_resenas_recibidas(documento: str, orden: str = "fecha"):
    campo = "fecha_creacion"
    if orden == "calificacion":
        campo = "calificacion"
    
    return list(db.resenas.find(
        {"documento_conductor": documento}, 
        {"_id": 0}
        ).sort(campo, -1))


#TODO: REQUERIMIENTOS FUNCIONALES DE CONSULTA Y DE ANALITICA

TZ = "America/Bogota"
COL = timezone(timedelta(hours=-5))


def fecha(texto: str) -> datetime:
    """'2026-01-31' -> datetime a las 00:00 hora Colombia."""
    return datetime.fromisoformat(texto).replace(tzinfo=COL)


def rango(inicio: str, fin: str):
    """Rango [inicio, fin] incluyendo todo el día 'fin'."""
    return {"$gte": fecha(inicio), "$lt": fecha(fin) + timedelta(days=1)}


# RFC1 – Top 10 conductores por calificación en un período
# Ejemplo: /consultas/top-conductores?inicio=2026-01-01&fin=2026-12-31&zona=Chapinero
@app.get("/consultas/top-conductores")
def rfc1_top_conductores(inicio: str, fin: str, zona: Optional[str] = None):
    periodo = rango(inicio, fin)
    es_resena_publicada = {"$and": [{"$eq": ["$tipo", "resena"]},
                                    {"$eq": ["$estado", "publicada"]}]}
    pipeline = [
        {"$match": {"fecha_creacion": periodo}},
        {"$set": {"tipo": "resena"}},
        {"$unionWith": {
            "coll": "calificaciones_pasajero",
            "pipeline": [
                {"$match": {"fecha_creacion": periodo}},
                {"$set": {"tipo": "calificacion"}}
            ]}},
        {"$group": {
            "_id": "$documento_conductor",
            "nombre_conductor": {"$first": "$nombre_conductor"},
            "viajes": {"$addToSet": "$id_viaje"},
            "zonas": {"$addToSet": {"$cond": [{"$eq": ["$tipo", "resena"]},
                                            "$localidad_origen", "$$REMOVE"]}},
            "suma_calif": {"$sum": {"$cond": [es_resena_publicada, "$calificacion", 0]}},
            "total_resenas": {"$sum": {"$cond": [es_resena_publicada, 1, 0]}}
        }},
        {"$match": {"total_resenas": {"$gt": 0}}},
    ]
    if zona:
        pipeline.append({"$match": {"zonas": zona}})
    pipeline += [
        {"$project": {
            "_id": 0,
            "documento_conductor": "$_id",
            "nombre_conductor": 1,
            "zonas_origen": "$zonas",
            "calificacion_promedio": {"$round": [{"$divide": ["$suma_calif", "$total_resenas"]}, 2]},
            "total_resenas": 1,
            "viajes_completados": {"$size": "$viajes"}
        }},
        {"$sort": {"calificacion_promedio": -1, "total_resenas": -1}},
        {"$limit": 10}
    ]
    return list(db.resenas.aggregate(pipeline))


# RFC2 – Evolución mensual de la calificación de un conductor en un año
# Ejemplo: /consultas/conductores/1020304050/evolucion?anio=2026
@app.get("/consultas/conductores/{documento}/evolucion")
def rfc2_evolucion(documento: str, anio: int):
    pipeline = [
        {"$match": {
            "documento_conductor": documento,
            "estado": "publicada",
            "fecha_creacion": {"$gte": datetime(anio, 1, 1, tzinfo=COL),
                            "$lt": datetime(anio + 1, 1, 1, tzinfo=COL)}
        }},
        {"$group": {
            "_id": {"$month": {"date": "$fecha_creacion", "timezone": TZ}},
            "promedio": {"$avg": "$calificacion"},
            "total_resenas": {"$sum": 1}
        }},
        {"$project": {"_id": 0, "mes": "$_id",
                    "promedio": {"$round": ["$promedio", 2]}, "total_resenas": 1}},
        {"$densify": {"field": "mes", "range": {"step": 1, "bounds": [1, 13]}}},
        {"$set": {"total_resenas": {"$ifNull": ["$total_resenas", 0]},
                "promedio": {"$ifNull": ["$promedio", None]}}},
        {"$setWindowFields": {
            "sortBy": {"mes": 1},
            "output": {"anteriores": {"$push": "$promedio",
                                    "window": {"documents": ["unbounded", -1]}}}
        }},
        {"$set": {"promedio_anterior": {"$last": {
            "$filter": {"input": "$anteriores", "cond": {"$ne": ["$$this", None]}}}}}},
        {"$set": {"variacion": {"$cond": [
            {"$and": [{"$ne": ["$promedio", None]}, {"$ne": ["$promedio_anterior", None]}]},
            {"$round": [{"$subtract": ["$promedio", "$promedio_anterior"]}, 2]},
            None]}}},
        {"$set": {"tendencia": {"$switch": {"branches": [
            {"case": {"$eq": ["$variacion", None]}, "then": "sin dato"},
            {"case": {"$gt": ["$variacion", 0]}, "then": "sube"},
            {"case": {"$lt": ["$variacion", 0]}, "then": "baja"}
        ], "default": "estable"}}}},
        {"$unset": ["anteriores", "promedio_anterior"]},
        {"$sort": {"mes": 1}}
    ]
    return list(db.resenas.aggregate(pipeline))


# RFC3 – Perfil comparativo de conductores de una universidad
# Ejemplo: /consultas/universidades/comparativo?universidad=Universidad de los Andes
@app.get("/consultas/universidades/comparativo")
def rfc3_comparativo(universidad: str):
    pipeline = [
        {"$match": {"estado": "publicada"}},
        {"$sort": {"fecha_creacion": -1}},
        {"$group": {
            "_id": "$documento_conductor",
            "nombre_conductor": {"$first": "$nombre_conductor"},
            "universidad": {"$first": "$universidad_conductor"},
            "zona": {"$first": "$localidad_origen"},
            "suma": {"$sum": "$calificacion"},
            "total": {"$sum": 1},
            "con_respuesta": {"$sum": {"$cond": [
                {"$eq": [{"$ifNull": ["$respuesta.texto", None]}, None]}, 0, 1]}}
        }},
        {"$setWindowFields": {
            "partitionBy": "$zona",
            "output": {"suma_zona": {"$sum": "$suma"},
                    "total_zona": {"$sum": "$total"}}
        }},
        {"$match": {"universidad": universidad}},
        {"$project": {
            "_id": 0,
            "documento_conductor": "$_id",
            "nombre_conductor": 1,
            "zona": 1,
            "calificacion_promedio": {"$round": [{"$divide": ["$suma", "$total"]}, 2]},
            "total_resenas": "$total",
            "pct_con_respuesta": {"$round": [{"$multiply": [
                {"$divide": ["$con_respuesta", "$total"]}, 100]}, 1]},
            "promedio_zonal": {"$round": [{"$divide": ["$suma_zona", "$total_zona"]}, 2]}
        }},
        {"$set": {"debajo_promedio_zonal": {"$lt": ["$calificacion_promedio", "$promedio_zonal"]}}},
        {"$sort": {"calificacion_promedio": -1, "total_resenas": -1}}
    ]
    return list(db.resenas.aggregate(pipeline))


# RFA1 – Tablero de reputación del conductor
# Ejemplo: /analitica/conductores/1020304050?inicio=2026-01-01&fin=2026-12-31
@app.get("/analitica/conductores/{documento}")
def rfa1_tablero_conductor(documento: str, inicio: str, fin: str):
    publicada = {"$eq": ["$estado", "publicada"]}
    pipeline = [
        {"$match": {"documento_conductor": documento,
                    "fecha_creacion": rango(inicio, fin)}},
        {"$facet": {
            "indicadores": [
                {"$group": {
                    "_id": None,
                    "total_recibidas": {"$sum": 1},
                    "publicadas": {"$sum": {"$cond": [publicada, 1, 0]}},
                    "suma_publicadas": {"$sum": {"$cond": [publicada, "$calificacion", 0]}},
                    "respondidas": {"$sum": {"$cond": [
                        {"$and": [publicada,
                                {"$ne": [{"$ifNull": ["$respuesta.texto", None]}, None]}]},
                        1, 0]}},
                    "eliminadas": {"$sum": {"$cond": [{"$eq": ["$estado", "eliminada"]}, 1, 0]}},
                    "eliminadas_por_conductor": {"$sum": {"$cond": [
                        {"$eq": ["$eliminado.por", "conductor"]}, 1, 0]}},
                    "eliminadas_por_pasajero": {"$sum": {"$cond": [
                        {"$eq": ["$eliminado.por", "pasajero"]}, 1, 0]}},
                    "destacadas": {"$sum": {"$cond": [{"$eq": ["$destacada", True]}, 1, 0]}}
                }},
                {"$project": {
                    "_id": 0,
                    "calificacion_promedio": {"$cond": [
                        {"$gt": ["$publicadas", 0]},
                        {"$round": [{"$divide": ["$suma_publicadas", "$publicadas"]}, 2]},
                        None]},
                    "total_recibidas": 1,
                    "publicadas": 1,
                    "pct_respondidas": {"$cond": [
                        {"$gt": ["$publicadas", 0]},
                        {"$round": [{"$multiply": [{"$divide": ["$respondidas", "$publicadas"]}, 100]}, 1]},
                        0]},
                    "eliminadas": 1,
                    "eliminadas_por_conductor": 1,
                    "eliminadas_por_pasajero": 1,
                    "destacadas": 1
                }}
            ],
            "evolucion": [
                {"$match": {"estado": "publicada"}},
                {"$group": {
                    "_id": {"$dateToString": {"format": "%Y-%m", "date": "$fecha_creacion",
                                            "timezone": TZ}},
                    "promedio": {"$avg": "$calificacion"},
                    "total": {"$sum": 1}
                }},
                {"$project": {"_id": 0, "mes": "$_id",
                            "promedio": {"$round": ["$promedio", 2]}, "total": 1}},
                {"$sort": {"mes": 1}}
            ]
        }}
    ]
    resultado = list(db.resenas.aggregate(pipeline))[0]
    indicadores = resultado["indicadores"][0] if resultado["indicadores"] else {
        "calificacion_promedio": None, "total_recibidas": 0, "publicadas": 0,
        "pct_respondidas": 0, "eliminadas": 0, "eliminadas_por_conductor": 0,
        "eliminadas_por_pasajero": 0, "destacadas": 0}
    return {"documento_conductor": documento,
            "indicadores": indicadores,
            "evolucion": resultado["evolucion"]}


# RFA2 – Tablero de reputación del pasajero
# Ejemplo: /analitica/pasajeros/1098765432?inicio=2026-01-01&fin=2026-12-31
@app.get("/analitica/pasajeros/{documento}")
def rfa2_tablero_pasajero(documento: str, inicio: str, fin: str):
    periodo = rango(inicio, fin)
    escrita = {"$eq": ["$tipo", "escrita"]}
    recibida = {"$eq": ["$tipo", "recibida"]}
    pipeline = [
        {"$match": {"documento_pasajero": documento, "fecha_creacion": periodo}},
        {"$set": {"tipo": "escrita"}},
        {"$unionWith": {
            "coll": "calificaciones_pasajero",
            "pipeline": [
                {"$match": {"documento_pasajero": documento, "fecha_creacion": periodo}},
                {"$set": {"tipo": "recibida"}}
            ]}},
        {"$group": {
            "_id": None,
            "total_escritas": {"$sum": {"$cond": [escrita, 1, 0]}},
            "escritas_publicadas": {"$sum": {"$cond": [
                {"$and": [escrita, {"$eq": ["$estado", "publicada"]}]}, 1, 0]}},
            "escritas_eliminadas": {"$sum": {"$cond": [
                {"$and": [escrita, {"$eq": ["$estado", "eliminada"]}]}, 1, 0]}},
            "prom_otorgado": {"$avg": {"$cond": [escrita, "$calificacion", "$$REMOVE"]}},
            "con_respuesta": {"$sum": {"$cond": [
                {"$and": [escrita, {"$ne": [{"$ifNull": ["$respuesta.texto", None]}, None]}]},
                1, 0]}},
            "total_calif_recibidas": {"$sum": {"$cond": [recibida, 1, 0]}},
            "prom_recibido": {"$avg": {"$cond": [recibida, "$calificacion", "$$REMOVE"]}}
        }},
        {"$project": {
            "_id": 0,
            "total_resenas_escritas": "$total_escritas",
            "escritas_publicadas": 1,
            "escritas_eliminadas": 1,
            "calificacion_promedio_otorgada": {"$round": ["$prom_otorgado", 2]},
            "resenas_con_respuesta": "$con_respuesta",
            "total_calificaciones_recibidas": "$total_calif_recibidas",
            "calificacion_promedio_recibida": {"$round": ["$prom_recibido", 2]}
        }}
    ]
    resultado = list(db.resenas.aggregate(pipeline))
    datos = resultado[0] if resultado else {
        "total_resenas_escritas": 0, "escritas_publicadas": 0, "escritas_eliminadas": 0,
        "calificacion_promedio_otorgada": None, "resenas_con_respuesta": 0,
        "total_calificaciones_recibidas": 0, "calificacion_promedio_recibida": None}
    return {"documento_pasajero": documento, **datos}



