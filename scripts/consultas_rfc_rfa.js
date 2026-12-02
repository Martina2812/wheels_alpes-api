//  Wheels Alpes – Entrega 3 (NoSQL)
//  Consultas de requerimientos RFC1, RFC2, RFC3, RFA1 y RFA2


const TZ = "America/Bogota";



//  RFC1 – Top 10 conductores por calificación en un período
//  Parámetros: fecha inicio, fecha fin y zona tarifaria (opcional)

const rfc1_inicio = ISODate("2026-01-01T00:00:00-05:00");
const rfc1_fin    = ISODate("2027-01-01T00:00:00-05:00");   // exclusiva
const rfc1_zona   = null;   // ej. "Suba"; null = todas las zonas

const rfc1 = db.resenas.aggregate([
  // 1. Reseñas del período (todas, para poder contar viajes)
  { $match: { fecha_creacion: { $gte: rfc1_inicio, $lt: rfc1_fin } } },
  { $set: { tipo: "resena" } },

  // 2. Sumar las calificaciones del período (solo aportan viajes)
  { $unionWith: {
      coll: "calificaciones_pasajero",
      pipeline: [
        { $match: { fecha_creacion: { $gte: rfc1_inicio, $lt: rfc1_fin } } },
        { $set: { tipo: "calificacion" } }
      ]
  } },

  // 3. Una fila por conductor
  { $group: {
      _id: "$documento_conductor",
      nombre_conductor: { $first: "$nombre_conductor" },
      viajes: { $addToSet: "$id_viaje" },
      zonas: { $addToSet: { $cond: [ { $eq: ["$tipo", "resena"] }, "$localidad_origen", "$$REMOVE" ] } },
      suma_calif: { $sum: { $cond: [
        { $and: [ { $eq: ["$tipo", "resena"] }, { $eq: ["$estado", "publicada"] } ] },
        "$calificacion", 0 ] } },
      total_resenas: { $sum: { $cond: [
        { $and: [ { $eq: ["$tipo", "resena"] }, { $eq: ["$estado", "publicada"] } ] },
        1, 0 ] } }
  } },
  { $match: { total_resenas: { $gt: 0 } } },

  // 4. Filtro opcional por zona de origen
  ...(rfc1_zona ? [ { $match: { zonas: rfc1_zona } } ] : []),

  // 5. Resultado
  { $project: {
      _id: 0,
      documento_conductor: "$_id",
      nombre_conductor: 1,
      zonas_origen: "$zonas",
      calificacion_promedio: { $round: [ { $divide: ["$suma_calif", "$total_resenas"] }, 2 ] },
      total_resenas: 1,
      viajes_completados: { $size: "$viajes" }
  } },
  { $sort: { calificacion_promedio: -1, total_resenas: -1 } },
  { $limit: 10 }
]).toArray();
print("\n===== RFC1 – Top 10 conductores ====="); printjson(rfc1);


//  RFC2 – Evolución mensual de la calificación de un conductor en un año
//  Parámetros: documento del conductor, año

const rfc2_conductor = "1010001237";   // Gabriela Osorio Salazar
const rfc2_anio      = 2026;

const rfc2 = db.resenas.aggregate([
  { $match: {
      documento_conductor: rfc2_conductor,
      estado: "publicada",
      fecha_creacion: {
        $gte: ISODate(`${rfc2_anio}-01-01T00:00:00-05:00`),
        $lt:  ISODate(`${rfc2_anio + 1}-01-01T00:00:00-05:00`)
      }
  } },
  // Promedio por mes
  { $group: {
      _id: { $month: { date: "$fecha_creacion", timezone: TZ } },
      promedio: { $avg: "$calificacion" },
      total_resenas: { $sum: 1 }
  } },
  { $project: { _id: 0, mes: "$_id", promedio: { $round: ["$promedio", 2] }, total_resenas: 1 } },

  // Completar los meses sin reseñas para que salgan los 12
  { $densify: { field: "mes", range: { step: 1, bounds: [1, 13] } } },
  { $set: { total_resenas: { $ifNull: ["$total_resenas", 0] },
            promedio: { $ifNull: ["$promedio", null] } } },

  // Comparar con el mes anterior que tuvo reseñas -> tendencia
  { $setWindowFields: {
      sortBy: { mes: 1 },
      output: {
        anteriores: { $push: "$promedio",
          window: { documents: ["unbounded", -1] } }
      }
  } },
  { $set: { promedio_anterior: { $last: {
      $filter: { input: "$anteriores", cond: { $ne: ["$$this", null] } } } } } },
  { $set: {
      variacion: { $cond: [
        { $and: [ { $ne: ["$promedio", null] }, { $ne: ["$promedio_anterior", null] } ] },
        { $round: [ { $subtract: ["$promedio", "$promedio_anterior"] }, 2 ] },
        null ] }
  } },
  { $set: {
      tendencia: { $switch: { branches: [
        { case: { $eq: ["$variacion", null] }, then: "sin dato" },
        { case: { $gt: ["$variacion", 0] },    then: "sube" },
        { case: { $lt: ["$variacion", 0] },    then: "baja" }
      ], default: "estable" } }
  } },
  { $unset: ["anteriores", "promedio_anterior"] },
  { $sort: { mes: 1 } }
]).toArray();
print("\n===== RFC2 – Evolución mensual ====="); printjson(rfc2);


//  RFC3 – Perfil comparativo de conductores de una universidad
//  Parámetro: universidad
//  El promedio zonal se calcula con TODOS los conductores de la misma
//  zona de origen (de cualquier universidad).

const rfc3_universidad = "Universidad de los Andes";

const rfc3 = db.resenas.aggregate([
  { $match: { estado: "publicada" } },

  // Estadísticas por conductor
  { $sort: { fecha_creacion: -1 } },
  { $group: {
      _id: "$documento_conductor",
      nombre_conductor: { $first: "$nombre_conductor" },
      universidad: { $first: "$universidad_conductor" },
      zona: { $first: "$localidad_origen" },          // zona más reciente
      suma: { $sum: "$calificacion" },
      total: { $sum: 1 },
      con_respuesta: { $sum: { $cond: [
        { $eq: [ { $ifNull: ["$respuesta.texto", null] }, null ] }, 0, 1 ] } }
  } },

  // Promedio de la zona (ponderado por número de reseñas)
  { $setWindowFields: {
      partitionBy: "$zona",
      output: {
        suma_zona:  { $sum: "$suma" },
        total_zona: { $sum: "$total" }
      }
  } },

  // Ahora sí, solo los de la universidad pedida
  { $match: { universidad: rfc3_universidad } },
  { $project: {
      _id: 0,
      documento_conductor: "$_id",
      nombre_conductor: 1,
      zona: 1,
      calificacion_promedio: { $round: [ { $divide: ["$suma", "$total"] }, 2 ] },
      total_resenas: "$total",
      pct_con_respuesta: { $round: [ { $multiply: [ { $divide: ["$con_respuesta", "$total"] }, 100 ] }, 1 ] },
      promedio_zonal: { $round: [ { $divide: ["$suma_zona", "$total_zona"] }, 2 ] }
  } },
  { $set: { debajo_promedio_zonal: { $lt: ["$calificacion_promedio", "$promedio_zonal"] } } },
  { $sort: { calificacion_promedio: -1, total_resenas: -1 } }
]).toArray();
print("\n===== RFC3 – Comparativo por universidad ====="); printjson(rfc3);


//  RFA1 – Tablero de reputación del conductor
//  Parámetros: documento del conductor, rango de fechas

const rfa1_conductor = "1010001237";   // Gabriela Osorio Salazar
const rfa1_inicio    = ISODate("2026-01-01T00:00:00-05:00");
const rfa1_fin       = ISODate("2027-01-01T00:00:00-05:00");   // exclusiva

const rfa1 = db.resenas.aggregate([
  { $match: {
      documento_conductor: rfa1_conductor,
      fecha_creacion: { $gte: rfa1_inicio, $lt: rfa1_fin }
  } },
  { $facet: {
      // Indicadores generales
      indicadores: [
        { $group: {
            _id: null,
            total_recibidas: { $sum: 1 },
            publicadas: { $sum: { $cond: [ { $eq: ["$estado", "publicada"] }, 1, 0 ] } },
            suma_publicadas: { $sum: { $cond: [ { $eq: ["$estado", "publicada"] }, "$calificacion", 0 ] } },
            respondidas: { $sum: { $cond: [
              { $and: [ { $eq: ["$estado", "publicada"] },
                        { $ne: [ { $ifNull: ["$respuesta.texto", null] }, null ] } ] }, 1, 0 ] } },
            eliminadas: { $sum: { $cond: [ { $eq: ["$estado", "eliminada"] }, 1, 0 ] } },
            eliminadas_por_conductor: { $sum: { $cond: [ { $eq: ["$eliminado.por", "conductor"] }, 1, 0 ] } },
            eliminadas_por_pasajero:  { $sum: { $cond: [ { $eq: ["$eliminado.por", "pasajero"] }, 1, 0 ] } },
            destacadas: { $sum: { $cond: [ { $eq: ["$destacada", true] }, 1, 0 ] } }
        } },
        { $project: {
            _id: 0,
            calificacion_promedio: { $cond: [ { $gt: ["$publicadas", 0] },
              { $round: [ { $divide: ["$suma_publicadas", "$publicadas"] }, 2 ] }, null ] },
            total_recibidas: 1,
            publicadas: 1,
            pct_respondidas: { $cond: [ { $gt: ["$publicadas", 0] },
              { $round: [ { $multiply: [ { $divide: ["$respondidas", "$publicadas"] }, 100 ] }, 1 ] }, 0 ] },
            eliminadas: 1, eliminadas_por_conductor: 1, eliminadas_por_pasajero: 1,
            destacadas: 1
        } }
      ],
      // Evolución del promedio mes a mes dentro del rango
      evolucion: [
        { $match: { estado: "publicada" } },
        { $group: {
            _id: { $dateToString: { format: "%Y-%m", date: "$fecha_creacion", timezone: TZ } },
            promedio: { $avg: "$calificacion" },
            total: { $sum: 1 }
        } },
        { $project: { _id: 0, mes: "$_id", promedio: { $round: ["$promedio", 2] }, total: 1 } },
        { $sort: { mes: 1 } }
      ]
  } },
  { $project: {
      documento_conductor: rfa1_conductor,
      indicadores: { $ifNull: [ { $first: "$indicadores" },
        { calificacion_promedio: null, total_recibidas: 0, publicadas: 0, pct_respondidas: 0,
          eliminadas: 0, eliminadas_por_conductor: 0, eliminadas_por_pasajero: 0, destacadas: 0 } ] },
      evolucion: 1
  } }
]).toArray();
print("\n===== RFA1 – Tablero del conductor ====="); printjson(rfa1);


//  RFA2 – Tablero de reputación del pasajero
//  Parámetros: documento del pasajero, rango de fechas
//  Junta lo que el pasajero escribió (resenas) con lo que recibió
//  (calificaciones) en un solo $group.

const rfa2_pasajero = "1010134833";    // Daniel Ramírez Ortiz
const rfa2_inicio   = ISODate("2026-01-01T00:00:00-05:00");
const rfa2_fin      = ISODate("2027-01-01T00:00:00-05:00");   // exclusiva

const rfa2 = db.resenas.aggregate([
  { $match: {
      documento_pasajero: rfa2_pasajero,
      fecha_creacion: { $gte: rfa2_inicio, $lt: rfa2_fin }
  } },
  { $set: { tipo: "escrita" } },
  { $unionWith: {
      coll: "calificaciones_pasajero",
      pipeline: [
        { $match: {
            documento_pasajero: rfa2_pasajero,
            fecha_creacion: { $gte: rfa2_inicio, $lt: rfa2_fin }
        } },
        { $set: { tipo: "recibida" } }
      ]
  } },
  { $group: {
      _id: null,
      total_escritas: { $sum: { $cond: [ { $eq: ["$tipo", "escrita"] }, 1, 0 ] } },
      escritas_publicadas: { $sum: { $cond: [
        { $and: [ { $eq: ["$tipo", "escrita"] }, { $eq: ["$estado", "publicada"] } ] }, 1, 0 ] } },
      escritas_eliminadas: { $sum: { $cond: [
        { $and: [ { $eq: ["$tipo", "escrita"] }, { $eq: ["$estado", "eliminada"] } ] }, 1, 0 ] } },
      prom_otorgado: { $avg: { $cond: [ { $eq: ["$tipo", "escrita"] }, "$calificacion", "$$REMOVE" ] } },
      con_respuesta: { $sum: { $cond: [
        { $and: [ { $eq: ["$tipo", "escrita"] },
                  { $ne: [ { $ifNull: ["$respuesta.texto", null] }, null ] } ] }, 1, 0 ] } },
      total_calif_recibidas: { $sum: { $cond: [ { $eq: ["$tipo", "recibida"] }, 1, 0 ] } },
      prom_recibido: { $avg: { $cond: [ { $eq: ["$tipo", "recibida"] }, "$calificacion", "$$REMOVE" ] } }
  } },
  { $project: {
      _id: 0,
      documento_pasajero: rfa2_pasajero,
      total_resenas_escritas: "$total_escritas",
      escritas_publicadas: 1,
      escritas_eliminadas: 1,
      calificacion_promedio_otorgada: { $round: ["$prom_otorgado", 2] },
      resenas_con_respuesta: "$con_respuesta",
      total_calificaciones_recibidas: "$total_calif_recibidas",
      calificacion_promedio_recibida: { $round: ["$prom_recibido", 2] }
  } }
]).toArray();
print("\n===== RFA2 – Tablero del pasajero ====="); printjson(rfa2);

