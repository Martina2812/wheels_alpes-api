//  Wheels Alpes – Entrega 3 (NoSQL)
//  Script de población de datos de prueba 

(function () {

  const VIAJES = [
    {"id": 1, "fin": "2026-09-17T09:59:00", "dc": "1010001237", "nc": "Gabriela Osorio Salazar", "u": "Universidad del Rosario", "loc": "Suba", "dp": "1010124937", "np": "Camila Martínez Martínez"},
    {"id": 2, "fin": "2026-09-20T14:24:00", "dc": "1010001237", "nc": "Gabriela Osorio Salazar", "u": "Universidad del Rosario", "loc": "Puente Aranda", "dp": "1010126174", "np": "Susana Castro Castro"},
    {"id": 3, "fin": "2026-10-07T07:57:00", "dc": "1010001237", "nc": "Gabriela Osorio Salazar", "u": "Universidad del Rosario", "loc": "Puente Aranda", "dp": "1010127411", "np": "Esteban Navarro Cárdenas"},
    {"id": 5, "fin": "2026-09-15T13:44:00", "dc": "1010001237", "nc": "Gabriela Osorio Salazar", "u": "Universidad del Rosario", "loc": "Candelaria", "dp": "1010129885", "np": "Isabella Pérez Beltrán"},
    {"id": 6, "fin": "2026-08-14T07:49:00", "dc": "1010001237", "nc": "Gabriela Osorio Salazar", "u": "Universidad del Rosario", "loc": "Engativá", "dp": "1010131122", "np": "Esteban Pardo Martínez"},
    {"id": 7, "fin": "2026-10-13T18:24:00", "dc": "1010001237", "nc": "Gabriela Osorio Salazar", "u": "Universidad del Rosario", "loc": "Puente Aranda", "dp": "1010132359", "np": "Sara Torres Ramírez"},
    {"id": 8, "fin": "2026-10-10T08:48:00", "dc": "1010001237", "nc": "Gabriela Osorio Salazar", "u": "Universidad del Rosario", "loc": "Chapinero", "dp": "1010133596", "np": "Mauricio Ortiz Díaz"},
    {"id": 9, "fin": "2026-09-09T14:30:00", "dc": "1010001237", "nc": "Gabriela Osorio Salazar", "u": "Universidad del Rosario", "loc": "Usaquén", "dp": "1010134833", "np": "Daniel Ramírez Ortiz"},
    {"id": 10, "fin": "2026-09-08T10:03:00", "dc": "1010001237", "nc": "Gabriela Osorio Salazar", "u": "Universidad del Rosario", "loc": "Kennedy", "dp": "1010136070", "np": "Andrés Torres Sánchez"},
    {"id": 16, "fin": "2026-09-17T09:50:00", "dc": "1010002474", "nc": "Camilo Pérez Gutiérrez", "u": "Universidad Externado de Colombia", "loc": "Chapinero", "dp": "1010143492", "np": "Mateo García Martínez"},
    {"id": 17, "fin": "2026-08-26T18:54:00", "dc": "1010002474", "nc": "Camilo Pérez Gutiérrez", "u": "Universidad Externado de Colombia", "loc": "Teusaquillo", "dp": "1010144729", "np": "Valentina Peña Salazar"},
    {"id": 18, "fin": "2026-08-16T07:53:00", "dc": "1010002474", "nc": "Camilo Pérez Gutiérrez", "u": "Universidad Externado de Colombia", "loc": "Kennedy", "dp": "1010145966", "np": "Manuela Peña Martínez"},
    {"id": 20, "fin": "2026-09-12T13:53:00", "dc": "1010002474", "nc": "Camilo Pérez Gutiérrez", "u": "Universidad Externado de Colombia", "loc": "Candelaria", "dp": "1010148440", "np": "Camila Martínez Martínez"},
    {"id": 21, "fin": "2026-09-07T09:23:00", "dc": "1010002474", "nc": "Camilo Pérez Gutiérrez", "u": "Universidad Externado de Colombia", "loc": "Fontibón", "dp": "1010149677", "np": "Alejandro Salazar Beltrán"},
    {"id": 22, "fin": "2026-08-11T09:06:00", "dc": "1010002474", "nc": "Camilo Pérez Gutiérrez", "u": "Universidad Externado de Colombia", "loc": "San Cristóbal", "dp": "1010150914", "np": "Gabriela Martínez Herrera"},
    {"id": 23, "fin": "2026-09-09T14:36:00", "dc": "1010002474", "nc": "Camilo Pérez Gutiérrez", "u": "Universidad Externado de Colombia", "loc": "Usaquén", "dp": "1010152151", "np": "Esteban Gómez Ramírez"},
    {"id": 24, "fin": "2026-10-15T07:07:00", "dc": "1010002474", "nc": "Camilo Pérez Gutiérrez", "u": "Universidad Externado de Colombia", "loc": "Fontibón", "dp": "1010153388", "np": "Esteban Torres Peña"},
    {"id": 25, "fin": "2026-08-23T15:04:00", "dc": "1010002474", "nc": "Camilo Pérez Gutiérrez", "u": "Universidad Externado de Colombia", "loc": "Fontibón", "dp": "1010154625", "np": "Susana Sánchez Herrera"},
    {"id": 31, "fin": "2026-08-28T07:32:00", "dc": "1010003711", "nc": "Felipe López Jiménez", "u": "Universidad Nacional de Colombia", "loc": "Barrios Unidos", "dp": "1010162047", "np": "Sara Ortiz Suárez"},
    {"id": 32, "fin": "2026-10-01T14:54:00", "dc": "1010003711", "nc": "Felipe López Jiménez", "u": "Universidad Nacional de Colombia", "loc": "Puente Aranda", "dp": "1010163284", "np": "Mauricio Jiménez Vargas"},
    {"id": 33, "fin": "2026-08-31T08:59:00", "dc": "1010003711", "nc": "Felipe López Jiménez", "u": "Universidad Nacional de Colombia", "loc": "Barrios Unidos", "dp": "1010164521", "np": "Susana Rodríguez Suárez"},
    {"id": 35, "fin": "2026-10-16T07:05:00", "dc": "1010003711", "nc": "Felipe López Jiménez", "u": "Universidad Nacional de Colombia", "loc": "Chapinero", "dp": "1010166995", "np": "Paula Ramírez Cortés"},
    {"id": 36, "fin": "2026-09-24T09:46:00", "dc": "1010003711", "nc": "Felipe López Jiménez", "u": "Universidad Nacional de Colombia", "loc": "Puente Aranda", "dp": "1010168232", "np": "Santiago Jiménez López"},
    {"id": 37, "fin": "2026-09-20T09:27:00", "dc": "1010003711", "nc": "Felipe López Jiménez", "u": "Universidad Nacional de Colombia", "loc": "Engativá", "dp": "1010169469", "np": "Andrés Suárez Sánchez"},
    {"id": 38, "fin": "2026-08-30T19:03:00", "dc": "1010003711", "nc": "Felipe López Jiménez", "u": "Universidad Nacional de Colombia", "loc": "Candelaria", "dp": "1010170706", "np": "María Cortés Ortiz"},
    {"id": 39, "fin": "2026-08-22T18:12:00", "dc": "1010003711", "nc": "Felipe López Jiménez", "u": "Universidad Nacional de Colombia", "loc": "Santa Fe", "dp": "1010171943", "np": "Paula Cortés Castro"},
    {"id": 40, "fin": "2026-09-28T08:11:00", "dc": "1010003711", "nc": "Felipe López Jiménez", "u": "Universidad Nacional de Colombia", "loc": "Candelaria", "dp": "1010173180", "np": "Felipe Rojas Osorio"},
    {"id": 46, "fin": "2026-09-30T18:10:00", "dc": "1010004948", "nc": "Carlos Pardo Rojas", "u": "Universidad del Rosario", "loc": "Usaquén", "dp": "1010180602", "np": "Catalina Vargas Mejía"},
    {"id": 47, "fin": "2026-09-18T14:17:00", "dc": "1010004948", "nc": "Carlos Pardo Rojas", "u": "Universidad del Rosario", "loc": "Santa Fe", "dp": "1010181839", "np": "María Sánchez Gutiérrez"},
    {"id": 48, "fin": "2026-08-29T14:17:00", "dc": "1010004948", "nc": "Carlos Pardo Rojas", "u": "Universidad del Rosario", "loc": "Fontibón", "dp": "1010183076", "np": "Gabriela Vargas Suárez"},
    {"id": 50, "fin": "2026-09-28T07:57:00", "dc": "1010004948", "nc": "Carlos Pardo Rojas", "u": "Universidad del Rosario", "loc": "Usaquén", "dp": "1010185550", "np": "Andrés Cortés Ramírez"},
    {"id": 51, "fin": "2026-10-13T08:57:00", "dc": "1010004948", "nc": "Carlos Pardo Rojas", "u": "Universidad del Rosario", "loc": "Suba", "dp": "1010186787", "np": "Gabriela Acosta Pérez"},
    {"id": 52, "fin": "2026-10-03T08:35:00", "dc": "1010004948", "nc": "Carlos Pardo Rojas", "u": "Universidad del Rosario", "loc": "Fontibón", "dp": "1010188024", "np": "David Díaz Suárez"},
    {"id": 53, "fin": "2026-08-14T18:54:00", "dc": "1010004948", "nc": "Carlos Pardo Rojas", "u": "Universidad del Rosario", "loc": "Suba", "dp": "1010189261", "np": "Camilo Díaz Osorio"},
    {"id": 54, "fin": "2026-08-30T18:59:00", "dc": "1010004948", "nc": "Carlos Pardo Rojas", "u": "Universidad del Rosario", "loc": "Chapinero", "dp": "1010190498", "np": "Manuela Sánchez Moreno"},
    {"id": 61, "fin": "2026-08-13T08:39:00", "dc": "1010006185", "nc": "Felipe Pardo Gómez", "u": "Universidad Externado de Colombia", "loc": "Fontibón", "dp": "1010199157", "np": "Mateo Beltrán Castro"},
    {"id": 62, "fin": "2026-10-17T08:35:00", "dc": "1010006185", "nc": "Felipe Pardo Gómez", "u": "Universidad Externado de Colombia", "loc": "Puente Aranda", "dp": "1010200394", "np": "Alejandra López Osorio"},
    {"id": 63, "fin": "2026-08-05T10:10:00", "dc": "1010006185", "nc": "Felipe Pardo Gómez", "u": "Universidad Externado de Colombia", "loc": "Teusaquillo", "dp": "1010201631", "np": "Tomás Peña Moreno"},
    {"id": 65, "fin": "2026-09-02T14:26:00", "dc": "1010006185", "nc": "Felipe Pardo Gómez", "u": "Universidad Externado de Colombia", "loc": "Fontibón", "dp": "1010204105", "np": "Camilo Herrera Sánchez"},
    {"id": 66, "fin": "2026-08-17T09:00:00", "dc": "1010006185", "nc": "Felipe Pardo Gómez", "u": "Universidad Externado de Colombia", "loc": "Kennedy", "dp": "1010205342", "np": "Sebastián Salazar Beltrán"},
    {"id": 67, "fin": "2026-09-20T19:04:00", "dc": "1010006185", "nc": "Felipe Pardo Gómez", "u": "Universidad Externado de Colombia", "loc": "Puente Aranda", "dp": "1010206579", "np": "Andrea Peña Salazar"},
    {"id": 68, "fin": "2026-09-03T07:59:00", "dc": "1010006185", "nc": "Felipe Pardo Gómez", "u": "Universidad Externado de Colombia", "loc": "Fontibón", "dp": "1010207816", "np": "Santiago García Peña"},
    {"id": 69, "fin": "2026-09-10T08:39:00", "dc": "1010006185", "nc": "Felipe Pardo Gómez", "u": "Universidad Externado de Colombia", "loc": "Usaquén", "dp": "1010209053", "np": "Mariana López Moreno"},
    {"id": 70, "fin": "2026-08-25T13:56:00", "dc": "1010006185", "nc": "Felipe Pardo Gómez", "u": "Universidad Externado de Colombia", "loc": "Chapinero", "dp": "1010210290", "np": "Camilo Rojas Acosta"},
    {"id": 76, "fin": "2026-09-09T18:58:00", "dc": "1010007422", "nc": "Natalia Pardo Gómez", "u": "Universidad del Rosario", "loc": "Engativá", "dp": "1010217712", "np": "Catalina Martínez Cortés"},
    {"id": 77, "fin": "2026-09-24T18:49:00", "dc": "1010007422", "nc": "Natalia Pardo Gómez", "u": "Universidad del Rosario", "loc": "Teusaquillo", "dp": "1010218949", "np": "Sara Castro Moreno"},
    {"id": 78, "fin": "2026-09-05T17:44:00", "dc": "1010007422", "nc": "Natalia Pardo Gómez", "u": "Universidad del Rosario", "loc": "Suba", "dp": "1010220186", "np": "Valentina Osorio Sánchez"},
    {"id": 80, "fin": "2026-09-28T07:28:00", "dc": "1010007422", "nc": "Natalia Pardo Gómez", "u": "Universidad del Rosario", "loc": "Candelaria", "dp": "1010226371", "np": "Alejandro García Peña"},
    {"id": 81, "fin": "2026-08-23T09:22:00", "dc": "1010007422", "nc": "Natalia Pardo Gómez", "u": "Universidad del Rosario", "loc": "Teusaquillo", "dp": "1010227608", "np": "Miguel Cortés Pérez"},
    {"id": 82, "fin": "2026-09-17T07:31:00", "dc": "1010007422", "nc": "Natalia Pardo Gómez", "u": "Universidad del Rosario", "loc": "Puente Aranda", "dp": "1010228845", "np": "Andrea Díaz Ortiz"},
    {"id": 83, "fin": "2026-10-08T08:38:00", "dc": "1010007422", "nc": "Natalia Pardo Gómez", "u": "Universidad del Rosario", "loc": "Candelaria", "dp": "1010230082", "np": "Mauricio Rodríguez Ramírez"},
    {"id": 84, "fin": "2026-09-11T07:10:00", "dc": "1010007422", "nc": "Natalia Pardo Gómez", "u": "Universidad del Rosario", "loc": "Fontibón", "dp": "1010231319", "np": "Mariana Cárdenas Pérez"},
    {"id": 85, "fin": "2026-10-17T17:44:00", "dc": "1010007422", "nc": "Natalia Pardo Gómez", "u": "Universidad del Rosario", "loc": "Santa Fe", "dp": "1010232556", "np": "Esteban Acosta Sánchez"},
    {"id": 91, "fin": "2026-10-13T14:47:00", "dc": "1010008659", "nc": "Camilo Herrera Ramírez", "u": "Universidad Nacional de Colombia", "loc": "San Cristóbal", "dp": "1010239978", "np": "Sofía Osorio Ortiz"},
    {"id": 92, "fin": "2026-10-09T06:44:00", "dc": "1010008659", "nc": "Camilo Herrera Ramírez", "u": "Universidad Nacional de Colombia", "loc": "Candelaria", "dp": "1010241215", "np": "Manuela Moreno Díaz"},
    {"id": 93, "fin": "2026-09-16T08:31:00", "dc": "1010008659", "nc": "Camilo Herrera Ramírez", "u": "Universidad Nacional de Colombia", "loc": "Barrios Unidos", "dp": "1010242452", "np": "Sara Díaz Ortiz"},
    {"id": 95, "fin": "2026-10-10T06:39:00", "dc": "1010008659", "nc": "Camilo Herrera Ramírez", "u": "Universidad Nacional de Colombia", "loc": "Fontibón", "dp": "1010244926", "np": "Miguel Cortés Suárez"},
    {"id": 96, "fin": "2026-08-13T09:15:00", "dc": "1010008659", "nc": "Camilo Herrera Ramírez", "u": "Universidad Nacional de Colombia", "loc": "Barrios Unidos", "dp": "1010246163", "np": "Carlos Cárdenas Beltrán"},
    {"id": 97, "fin": "2026-08-05T08:12:00", "dc": "1010008659", "nc": "Camilo Herrera Ramírez", "u": "Universidad Nacional de Colombia", "loc": "Santa Fe", "dp": "1010247400", "np": "Miguel Beltrán Ortiz"},
    {"id": 98, "fin": "2026-09-27T06:56:00", "dc": "1010008659", "nc": "Camilo Herrera Ramírez", "u": "Universidad Nacional de Colombia", "loc": "Usaquén", "dp": "1010253585", "np": "Julián Cortés Beltrán"},
    {"id": 99, "fin": "2026-10-01T06:45:00", "dc": "1010008659", "nc": "Camilo Herrera Ramírez", "u": "Universidad Nacional de Colombia", "loc": "Usaquén", "dp": "1010254822", "np": "Daniel Ramírez Ortiz"},
    {"id": 100, "fin": "2026-08-09T08:06:00", "dc": "1010008659", "nc": "Camilo Herrera Ramírez", "u": "Universidad Nacional de Colombia", "loc": "Engativá", "dp": "1010256059", "np": "Mauricio Osorio Castro"},
    {"id": 106, "fin": "2026-10-02T17:53:00", "dc": "1010009896", "nc": "Jorge Acosta Torres", "u": "Universidad del Rosario", "loc": "Teusaquillo", "dp": "1010263481", "np": "Andrea Vargas Ortiz"},
    {"id": 107, "fin": "2026-09-15T14:32:00", "dc": "1010009896", "nc": "Jorge Acosta Torres", "u": "Universidad del Rosario", "loc": "Fontibón", "dp": "1010264718", "np": "Laura Jiménez Gutiérrez"},
    {"id": 108, "fin": "2026-09-12T07:54:00", "dc": "1010009896", "nc": "Jorge Acosta Torres", "u": "Universidad del Rosario", "loc": "Puente Aranda", "dp": "1010265955", "np": "Jorge Moreno Beltrán"},
    {"id": 110, "fin": "2026-10-11T14:19:00", "dc": "1010009896", "nc": "Jorge Acosta Torres", "u": "Universidad del Rosario", "loc": "Suba", "dp": "1010268429", "np": "Felipe Moreno Acosta"},
    {"id": 111, "fin": "2026-10-17T07:31:00", "dc": "1010009896", "nc": "Jorge Acosta Torres", "u": "Universidad del Rosario", "loc": "Engativá", "dp": "1010269666", "np": "Andrea Martínez Mejía"},
    {"id": 112, "fin": "2026-08-10T19:16:00", "dc": "1010009896", "nc": "Jorge Acosta Torres", "u": "Universidad del Rosario", "loc": "Suba", "dp": "1010270903", "np": "Jorge Díaz Navarro"},
    {"id": 113, "fin": "2026-09-26T07:28:00", "dc": "1010009896", "nc": "Jorge Acosta Torres", "u": "Universidad del Rosario", "loc": "Candelaria", "dp": "1010272140", "np": "Susana Martínez Quintero"},
    {"id": 114, "fin": "2026-09-22T08:08:00", "dc": "1010009896", "nc": "Jorge Acosta Torres", "u": "Universidad del Rosario", "loc": "Fontibón", "dp": "1010273377", "np": "Mateo Díaz Peña"},
    {"id": 121, "fin": "2026-09-08T13:50:00", "dc": "1010011133", "nc": "Paula Vargas Cortés", "u": "Pontificia Universidad Javeriana", "loc": "Kennedy", "dp": "1010282036", "np": "Catalina Peña Osorio"},
    {"id": 122, "fin": "2026-10-15T07:13:00", "dc": "1010011133", "nc": "Paula Vargas Cortés", "u": "Pontificia Universidad Javeriana", "loc": "Suba", "dp": "1010283273", "np": "Valentina Mejía Pérez"},
    {"id": 123, "fin": "2026-09-22T18:24:00", "dc": "1010011133", "nc": "Paula Vargas Cortés", "u": "Pontificia Universidad Javeriana", "loc": "Fontibón", "dp": "1010284510", "np": "Miguel Martínez Cárdenas"},
    {"id": 125, "fin": "2026-09-30T19:17:00", "dc": "1010011133", "nc": "Paula Vargas Cortés", "u": "Pontificia Universidad Javeriana", "loc": "Santa Fe", "dp": "1010286984", "np": "Daniela López Beltrán"},
    {"id": 126, "fin": "2026-08-04T17:58:00", "dc": "1010011133", "nc": "Paula Vargas Cortés", "u": "Pontificia Universidad Javeriana", "loc": "Candelaria", "dp": "1010288221", "np": "Sara Vargas Cortés"},
    {"id": 127, "fin": "2026-09-24T08:03:00", "dc": "1010011133", "nc": "Paula Vargas Cortés", "u": "Pontificia Universidad Javeriana", "loc": "San Cristóbal", "dp": "1010289458", "np": "Andrea Suárez García"},
    {"id": 128, "fin": "2026-08-09T15:00:00", "dc": "1010011133", "nc": "Paula Vargas Cortés", "u": "Pontificia Universidad Javeriana", "loc": "Teusaquillo", "dp": "1010290695", "np": "Andrés Quintero Pardo"},
    {"id": 129, "fin": "2026-09-15T09:09:00", "dc": "1010011133", "nc": "Paula Vargas Cortés", "u": "Pontificia Universidad Javeriana", "loc": "Santa Fe", "dp": "1010291932", "np": "Julián Osorio Gómez"},
    {"id": 130, "fin": "2026-09-26T18:05:00", "dc": "1010011133", "nc": "Paula Vargas Cortés", "u": "Pontificia Universidad Javeriana", "loc": "Santa Fe", "dp": "1010293169", "np": "Samuel Acosta Gómez"},
    {"id": 136, "fin": "2026-09-25T14:11:00", "dc": "1010012370", "nc": "Alejandra Cortés López", "u": "Universidad del Rosario", "loc": "Santa Fe", "dp": "1010129885", "np": "Isabella Pérez Beltrán"},
    {"id": 137, "fin": "2026-08-11T06:38:00", "dc": "1010012370", "nc": "Alejandra Cortés López", "u": "Universidad del Rosario", "loc": "Santa Fe", "dp": "1010131122", "np": "Esteban Pardo Martínez"},
    {"id": 138, "fin": "2026-08-04T18:48:00", "dc": "1010012370", "nc": "Alejandra Cortés López", "u": "Universidad del Rosario", "loc": "Teusaquillo", "dp": "1010132359", "np": "Sara Torres Ramírez"},
    {"id": 140, "fin": "2026-08-10T08:02:00", "dc": "1010012370", "nc": "Alejandra Cortés López", "u": "Universidad del Rosario", "loc": "San Cristóbal", "dp": "1010134833", "np": "Daniel Ramírez Ortiz"},
    {"id": 141, "fin": "2026-08-17T08:59:00", "dc": "1010012370", "nc": "Alejandra Cortés López", "u": "Universidad del Rosario", "loc": "San Cristóbal", "dp": "1010136070", "np": "Andrés Torres Sánchez"},
    {"id": 142, "fin": "2026-09-15T07:44:00", "dc": "1010012370", "nc": "Alejandra Cortés López", "u": "Universidad del Rosario", "loc": "Fontibón", "dp": "1010137307", "np": "Luisa Jiménez Ramírez"},
    {"id": 143, "fin": "2026-09-08T09:34:00", "dc": "1010012370", "nc": "Alejandra Cortés López", "u": "Universidad del Rosario", "loc": "Puente Aranda", "dp": "1010138544", "np": "Sara Cárdenas García"},
    {"id": 144, "fin": "2026-09-05T07:47:00", "dc": "1010012370", "nc": "Alejandra Cortés López", "u": "Universidad del Rosario", "loc": "Fontibón", "dp": "1010139781", "np": "Mateo Suárez Beltrán"},
    {"id": 145, "fin": "2026-09-11T18:20:00", "dc": "1010012370", "nc": "Alejandra Cortés López", "u": "Universidad del Rosario", "loc": "Chapinero", "dp": "1010141018", "np": "Juan Ortiz Salazar"},
    {"id": 151, "fin": "2026-08-29T10:08:00", "dc": "1010013607", "nc": "Camila Gómez Osorio", "u": "Universidad de los Andes", "loc": "Kennedy", "dp": "1010148440", "np": "Camila Martínez Martínez"},
    {"id": 152, "fin": "2026-09-13T07:48:00", "dc": "1010013607", "nc": "Camila Gómez Osorio", "u": "Universidad de los Andes", "loc": "Barrios Unidos", "dp": "1010149677", "np": "Alejandro Salazar Beltrán"},
    {"id": 153, "fin": "2026-09-30T08:56:00", "dc": "1010013607", "nc": "Camila Gómez Osorio", "u": "Universidad de los Andes", "loc": "San Cristóbal", "dp": "1010150914", "np": "Gabriela Martínez Herrera"},
    {"id": 155, "fin": "2026-08-07T09:21:00", "dc": "1010013607", "nc": "Camila Gómez Osorio", "u": "Universidad de los Andes", "loc": "San Cristóbal", "dp": "1010153388", "np": "Esteban Torres Peña"},
    {"id": 156, "fin": "2026-09-12T09:44:00", "dc": "1010013607", "nc": "Camila Gómez Osorio", "u": "Universidad de los Andes", "loc": "Suba", "dp": "1010154625", "np": "Susana Sánchez Herrera"},
    {"id": 157, "fin": "2026-10-09T07:34:00", "dc": "1010013607", "nc": "Camila Gómez Osorio", "u": "Universidad de los Andes", "loc": "Puente Aranda", "dp": "1010155862", "np": "Jorge Ortiz Peña"},
    {"id": 158, "fin": "2026-08-08T09:13:00", "dc": "1010013607", "nc": "Camila Gómez Osorio", "u": "Universidad de los Andes", "loc": "Fontibón", "dp": "1010157099", "np": "Camilo Acosta Moreno"},
    {"id": 159, "fin": "2026-10-02T09:06:00", "dc": "1010013607", "nc": "Camila Gómez Osorio", "u": "Universidad de los Andes", "loc": "Chapinero", "dp": "1010158336", "np": "Alejandra Salazar Vargas"},
    {"id": 160, "fin": "2026-10-04T08:09:00", "dc": "1010013607", "nc": "Camila Gómez Osorio", "u": "Universidad de los Andes", "loc": "Santa Fe", "dp": "1010159573", "np": "Valentina Quintero Martínez"},
    {"id": 166, "fin": "2026-10-16T08:07:00", "dc": "1010014844", "nc": "Carlos Ortiz Rojas", "u": "Universidad del Rosario", "loc": "Teusaquillo", "dp": "1010166995", "np": "Paula Ramírez Cortés"},
    {"id": 167, "fin": "2026-10-13T17:45:00", "dc": "1010014844", "nc": "Carlos Ortiz Rojas", "u": "Universidad del Rosario", "loc": "Santa Fe", "dp": "1010168232", "np": "Santiago Jiménez López"},
    {"id": 168, "fin": "2026-08-26T07:45:00", "dc": "1010014844", "nc": "Carlos Ortiz Rojas", "u": "Universidad del Rosario", "loc": "Suba", "dp": "1010169469", "np": "Andrés Suárez Sánchez"},
    {"id": 170, "fin": "2026-10-02T08:14:00", "dc": "1010014844", "nc": "Carlos Ortiz Rojas", "u": "Universidad del Rosario", "loc": "Chapinero", "dp": "1010171943", "np": "Paula Cortés Castro"},
    {"id": 171, "fin": "2026-09-13T10:23:00", "dc": "1010014844", "nc": "Carlos Ortiz Rojas", "u": "Universidad del Rosario", "loc": "Puente Aranda", "dp": "1010173180", "np": "Felipe Rojas Osorio"},
    {"id": 172, "fin": "2026-09-02T08:54:00", "dc": "1010014844", "nc": "Carlos Ortiz Rojas", "u": "Universidad del Rosario", "loc": "Usaquén", "dp": "1010174417", "np": "Alejandro García Jiménez"},
    {"id": 173, "fin": "2026-09-30T10:20:00", "dc": "1010014844", "nc": "Carlos Ortiz Rojas", "u": "Universidad del Rosario", "loc": "Puente Aranda", "dp": "1010175654", "np": "Juan Rojas Mejía"},
    {"id": 174, "fin": "2026-08-07T14:30:00", "dc": "1010014844", "nc": "Carlos Ortiz Rojas", "u": "Universidad del Rosario", "loc": "Chapinero", "dp": "1010176891", "np": "Mateo Jiménez Vargas"},
    {"id": 181, "fin": "2026-09-29T08:56:00", "dc": "1010016081", "nc": "Camilo Cortés Suárez", "u": "Universidad Nacional de Colombia", "loc": "Chapinero", "dp": "1010185550", "np": "Andrés Cortés Ramírez"},
    {"id": 182, "fin": "2026-08-17T09:24:00", "dc": "1010016081", "nc": "Camilo Cortés Suárez", "u": "Universidad Nacional de Colombia", "loc": "Usaquén", "dp": "1010186787", "np": "Gabriela Acosta Pérez"},
    {"id": 183, "fin": "2026-10-12T15:06:00", "dc": "1010016081", "nc": "Camilo Cortés Suárez", "u": "Universidad Nacional de Colombia", "loc": "Chapinero", "dp": "1010188024", "np": "David Díaz Suárez"},
    {"id": 185, "fin": "2026-10-17T09:15:00", "dc": "1010016081", "nc": "Camilo Cortés Suárez", "u": "Universidad Nacional de Colombia", "loc": "Barrios Unidos", "dp": "1010190498", "np": "Manuela Sánchez Moreno"},
    {"id": 186, "fin": "2026-08-06T08:15:00", "dc": "1010016081", "nc": "Camilo Cortés Suárez", "u": "Universidad Nacional de Colombia", "loc": "Suba", "dp": "1010191735", "np": "Mariana Gómez Mejía"},
    {"id": 187, "fin": "2026-10-05T13:50:00", "dc": "1010016081", "nc": "Camilo Cortés Suárez", "u": "Universidad Nacional de Colombia", "loc": "Barrios Unidos", "dp": "1010192972", "np": "Diego López Ortiz"},
    {"id": 188, "fin": "2026-10-15T07:37:00", "dc": "1010016081", "nc": "Camilo Cortés Suárez", "u": "Universidad Nacional de Colombia", "loc": "Candelaria", "dp": "1010194209", "np": "Gabriela Jiménez Moreno"},
    {"id": 189, "fin": "2026-08-23T17:32:00", "dc": "1010016081", "nc": "Camilo Cortés Suárez", "u": "Universidad Nacional de Colombia", "loc": "San Cristóbal", "dp": "1010195446", "np": "Daniela Vargas Moreno"},
    {"id": 190, "fin": "2026-09-24T15:06:00", "dc": "1010016081", "nc": "Camilo Cortés Suárez", "u": "Universidad Nacional de Colombia", "loc": "Fontibón", "dp": "1010196683", "np": "Luisa Pardo Gómez"},
    {"id": 196, "fin": "2026-08-29T08:02:00", "dc": "1010017318", "nc": "María Moreno Cortés", "u": "Universidad de los Andes", "loc": "Santa Fe", "dp": "1010204105", "np": "Camilo Herrera Sánchez"},
    {"id": 197, "fin": "2026-10-16T14:58:00", "dc": "1010017318", "nc": "María Moreno Cortés", "u": "Universidad de los Andes", "loc": "Santa Fe", "dp": "1010205342", "np": "Sebastián Salazar Beltrán"},
    {"id": 198, "fin": "2026-08-20T18:28:00", "dc": "1010017318", "nc": "María Moreno Cortés", "u": "Universidad de los Andes", "loc": "Suba", "dp": "1010206579", "np": "Andrea Peña Salazar"},
    {"id": 200, "fin": "2026-09-14T18:21:00", "dc": "1010017318", "nc": "María Moreno Cortés", "u": "Universidad de los Andes", "loc": "Puente Aranda", "dp": "1010209053", "np": "Mariana López Moreno"},
    {"id": 201, "fin": "2026-08-16T07:11:00", "dc": "1010017318", "nc": "María Moreno Cortés", "u": "Universidad de los Andes", "loc": "Teusaquillo", "dp": "1010210290", "np": "Camilo Rojas Acosta"},
    {"id": 202, "fin": "2026-08-07T09:34:00", "dc": "1010017318", "nc": "María Moreno Cortés", "u": "Universidad de los Andes", "loc": "Santa Fe", "dp": "1010211527", "np": "Julián Salazar Navarro"},
    {"id": 203, "fin": "2026-08-09T08:43:00", "dc": "1010017318", "nc": "María Moreno Cortés", "u": "Universidad de los Andes", "loc": "Teusaquillo", "dp": "1010212764", "np": "Mateo Herrera Suárez"},
    {"id": 204, "fin": "2026-08-24T14:07:00", "dc": "1010017318", "nc": "María Moreno Cortés", "u": "Universidad de los Andes", "loc": "Fontibón", "dp": "1010214001", "np": "María Rodríguez Cortés"},
    {"id": 205, "fin": "2026-09-09T06:37:00", "dc": "1010017318", "nc": "María Moreno Cortés", "u": "Universidad de los Andes", "loc": "Chapinero", "dp": "1010215238", "np": "Esteban García Sánchez"},
    {"id": 211, "fin": "2026-08-07T18:30:00", "dc": "1010018555", "nc": "Juan Rodríguez Jiménez", "u": "Universidad del Rosario", "loc": "Chapinero", "dp": "1010226371", "np": "Alejandro García Peña"},
    {"id": 212, "fin": "2026-08-30T07:03:00", "dc": "1010018555", "nc": "Juan Rodríguez Jiménez", "u": "Universidad del Rosario", "loc": "Fontibón", "dp": "1010227608", "np": "Miguel Cortés Pérez"},
    {"id": 213, "fin": "2026-09-09T08:39:00", "dc": "1010018555", "nc": "Juan Rodríguez Jiménez", "u": "Universidad del Rosario", "loc": "Suba", "dp": "1010228845", "np": "Andrea Díaz Ortiz"},
    {"id": 215, "fin": "2026-09-06T14:20:00", "dc": "1010018555", "nc": "Juan Rodríguez Jiménez", "u": "Universidad del Rosario", "loc": "San Cristóbal", "dp": "1010231319", "np": "Mariana Cárdenas Pérez"},
    {"id": 216, "fin": "2026-08-31T14:43:00", "dc": "1010018555", "nc": "Juan Rodríguez Jiménez", "u": "Universidad del Rosario", "loc": "Suba", "dp": "1010232556", "np": "Esteban Acosta Sánchez"},
    {"id": 217, "fin": "2026-09-14T07:39:00", "dc": "1010018555", "nc": "Juan Rodríguez Jiménez", "u": "Universidad del Rosario", "loc": "Chapinero", "dp": "1010233793", "np": "Juan López Pardo"},
    {"id": 218, "fin": "2026-08-22T07:34:00", "dc": "1010018555", "nc": "Juan Rodríguez Jiménez", "u": "Universidad del Rosario", "loc": "Engativá", "dp": "1010235030", "np": "Mariana Herrera Rodríguez"},
    {"id": 219, "fin": "2026-09-29T19:09:00", "dc": "1010018555", "nc": "Juan Rodríguez Jiménez", "u": "Universidad del Rosario", "loc": "San Cristóbal", "dp": "1010236267", "np": "Paula Torres Torres"},
    {"id": 220, "fin": "2026-09-15T17:58:00", "dc": "1010018555", "nc": "Juan Rodríguez Jiménez", "u": "Universidad del Rosario", "loc": "Engativá", "dp": "1010237504", "np": "Tomás Cárdenas Osorio"},
    {"id": 226, "fin": "2026-09-06T07:21:00", "dc": "1010019792", "nc": "Jorge Herrera Sánchez", "u": "Pontificia Universidad Javeriana", "loc": "Chapinero", "dp": "1010244926", "np": "Miguel Cortés Suárez"},
    {"id": 227, "fin": "2026-08-12T14:58:00", "dc": "1010019792", "nc": "Jorge Herrera Sánchez", "u": "Pontificia Universidad Javeriana", "loc": "Kennedy", "dp": "1010246163", "np": "Carlos Cárdenas Beltrán"},
    {"id": 228, "fin": "2026-10-03T07:24:00", "dc": "1010019792", "nc": "Jorge Herrera Sánchez", "u": "Pontificia Universidad Javeriana", "loc": "Santa Fe", "dp": "1010247400", "np": "Miguel Beltrán Ortiz"},
    {"id": 230, "fin": "2026-08-16T09:27:00", "dc": "1010019792", "nc": "Jorge Herrera Sánchez", "u": "Pontificia Universidad Javeriana", "loc": "Barrios Unidos", "dp": "1010254822", "np": "Daniel Ramírez Ortiz"},
    {"id": 231, "fin": "2026-08-06T18:53:00", "dc": "1010019792", "nc": "Jorge Herrera Sánchez", "u": "Pontificia Universidad Javeriana", "loc": "Chapinero", "dp": "1010256059", "np": "Mauricio Osorio Castro"},
    {"id": 232, "fin": "2026-08-04T18:58:00", "dc": "1010019792", "nc": "Jorge Herrera Sánchez", "u": "Pontificia Universidad Javeriana", "loc": "Fontibón", "dp": "1010257296", "np": "Diego Quintero Cárdenas"},
    {"id": 233, "fin": "2026-09-13T07:51:00", "dc": "1010019792", "nc": "Jorge Herrera Sánchez", "u": "Pontificia Universidad Javeriana", "loc": "Fontibón", "dp": "1010258533", "np": "Camilo Ramírez Herrera"},
    {"id": 234, "fin": "2026-08-21T09:09:00", "dc": "1010019792", "nc": "Jorge Herrera Sánchez", "u": "Pontificia Universidad Javeriana", "loc": "Fontibón", "dp": "1010259770", "np": "Valentina Gómez Torres"},
    {"id": 241, "fin": "2026-08-16T08:32:00", "dc": "1010021029", "nc": "Mariana Moreno Sánchez", "u": "Universidad de los Andes", "loc": "Candelaria", "dp": "1010268429", "np": "Felipe Moreno Acosta"},
    {"id": 242, "fin": "2026-10-15T14:47:00", "dc": "1010021029", "nc": "Mariana Moreno Sánchez", "u": "Universidad de los Andes", "loc": "Engativá", "dp": "1010269666", "np": "Andrea Martínez Mejía"},
    {"id": 243, "fin": "2026-09-25T07:58:00", "dc": "1010021029", "nc": "Mariana Moreno Sánchez", "u": "Universidad de los Andes", "loc": "Santa Fe", "dp": "1010270903", "np": "Jorge Díaz Navarro"},
    {"id": 245, "fin": "2026-10-12T07:04:00", "dc": "1010021029", "nc": "Mariana Moreno Sánchez", "u": "Universidad de los Andes", "loc": "Suba", "dp": "1010273377", "np": "Mateo Díaz Peña"},
    {"id": 246, "fin": "2026-08-28T09:02:00", "dc": "1010021029", "nc": "Mariana Moreno Sánchez", "u": "Universidad de los Andes", "loc": "Chapinero", "dp": "1010274614", "np": "Mateo Castro Salazar"},
    {"id": 247, "fin": "2026-08-18T08:35:00", "dc": "1010021029", "nc": "Mariana Moreno Sánchez", "u": "Universidad de los Andes", "loc": "San Cristóbal", "dp": "1010275851", "np": "Susana Salazar Peña"},
    {"id": 248, "fin": "2026-09-06T18:49:00", "dc": "1010021029", "nc": "Mariana Moreno Sánchez", "u": "Universidad de los Andes", "loc": "Usaquén", "dp": "1010277088", "np": "Nicolás Jiménez Vargas"},
    {"id": 249, "fin": "2026-09-16T19:00:00", "dc": "1010021029", "nc": "Mariana Moreno Sánchez", "u": "Universidad de los Andes", "loc": "Barrios Unidos", "dp": "1010278325", "np": "Sebastián Martínez Castro"},
    {"id": 250, "fin": "2026-08-03T18:39:00", "dc": "1010021029", "nc": "Mariana Moreno Sánchez", "u": "Universidad de los Andes", "loc": "Teusaquillo", "dp": "1010279562", "np": "Diego Rojas Gutiérrez"},
    {"id": 256, "fin": "2026-09-27T09:11:00", "dc": "1010022266", "nc": "Diego Díaz Peña", "u": "Universidad de los Andes", "loc": "Suba", "dp": "1010286984", "np": "Daniela López Beltrán"},
    {"id": 257, "fin": "2026-09-09T08:33:00", "dc": "1010022266", "nc": "Diego Díaz Peña", "u": "Universidad de los Andes", "loc": "Candelaria", "dp": "1010288221", "np": "Sara Vargas Cortés"},
    {"id": 258, "fin": "2026-09-29T08:24:00", "dc": "1010022266", "nc": "Diego Díaz Peña", "u": "Universidad de los Andes", "loc": "Suba", "dp": "1010289458", "np": "Andrea Suárez García"},
    {"id": 260, "fin": "2026-08-31T14:25:00", "dc": "1010022266", "nc": "Diego Díaz Peña", "u": "Universidad de los Andes", "loc": "Santa Fe", "dp": "1010291932", "np": "Julián Osorio Gómez"},
    {"id": 261, "fin": "2026-08-04T18:46:00", "dc": "1010022266", "nc": "Diego Díaz Peña", "u": "Universidad de los Andes", "loc": "San Cristóbal", "dp": "1010293169", "np": "Samuel Acosta Gómez"},
    {"id": 262, "fin": "2026-10-12T07:20:00", "dc": "1010022266", "nc": "Diego Díaz Peña", "u": "Universidad de los Andes", "loc": "Engativá", "dp": "1010294406", "np": "Laura Moreno Salazar"},
    {"id": 263, "fin": "2026-09-22T06:53:00", "dc": "1010022266", "nc": "Diego Díaz Peña", "u": "Universidad de los Andes", "loc": "Usaquén", "dp": "1010124937", "np": "Camila Martínez Martínez"},
    {"id": 264, "fin": "2026-09-04T14:30:00", "dc": "1010022266", "nc": "Diego Díaz Peña", "u": "Universidad de los Andes", "loc": "Suba", "dp": "1010126174", "np": "Susana Castro Castro"},
    {"id": 265, "fin": "2026-10-16T08:17:00", "dc": "1010022266", "nc": "Diego Díaz Peña", "u": "Universidad de los Andes", "loc": "Candelaria", "dp": "1010127411", "np": "Esteban Navarro Cárdenas"},
    {"id": 271, "fin": "2026-09-05T08:23:00", "dc": "1010023503", "nc": "Susana Acosta Cárdenas", "u": "Universidad de los Andes", "loc": "Barrios Unidos", "dp": "1010134833", "np": "Daniel Ramírez Ortiz"},
    {"id": 272, "fin": "2026-09-16T09:44:00", "dc": "1010023503", "nc": "Susana Acosta Cárdenas", "u": "Universidad de los Andes", "loc": "San Cristóbal", "dp": "1010136070", "np": "Andrés Torres Sánchez"},
    {"id": 273, "fin": "2026-09-19T08:49:00", "dc": "1010023503", "nc": "Susana Acosta Cárdenas", "u": "Universidad de los Andes", "loc": "Chapinero", "dp": "1010137307", "np": "Luisa Jiménez Ramírez"},
    {"id": 275, "fin": "2026-08-26T07:12:00", "dc": "1010023503", "nc": "Susana Acosta Cárdenas", "u": "Universidad de los Andes", "loc": "Suba", "dp": "1010139781", "np": "Mateo Suárez Beltrán"},
    {"id": 276, "fin": "2026-08-03T09:11:00", "dc": "1010023503", "nc": "Susana Acosta Cárdenas", "u": "Universidad de los Andes", "loc": "Teusaquillo", "dp": "1010141018", "np": "Juan Ortiz Salazar"},
    {"id": 277, "fin": "2026-10-01T08:20:00", "dc": "1010023503", "nc": "Susana Acosta Cárdenas", "u": "Universidad de los Andes", "loc": "Barrios Unidos", "dp": "1010142255", "np": "Juan Pardo Acosta"},
    {"id": 278, "fin": "2026-08-29T07:02:00", "dc": "1010023503", "nc": "Susana Acosta Cárdenas", "u": "Universidad de los Andes", "loc": "Kennedy", "dp": "1010143492", "np": "Mateo García Martínez"},
    {"id": 279, "fin": "2026-08-28T07:59:00", "dc": "1010023503", "nc": "Susana Acosta Cárdenas", "u": "Universidad de los Andes", "loc": "Barrios Unidos", "dp": "1010144729", "np": "Valentina Peña Salazar"},
    {"id": 280, "fin": "2026-09-28T18:37:00", "dc": "1010023503", "nc": "Susana Acosta Cárdenas", "u": "Universidad de los Andes", "loc": "San Cristóbal", "dp": "1010145966", "np": "Manuela Peña Martínez"},
    {"id": 286, "fin": "2026-09-10T14:12:00", "dc": "1010024740", "nc": "Paula Gómez Cortés", "u": "Universidad Externado de Colombia", "loc": "Barrios Unidos", "dp": "1010153388", "np": "Esteban Torres Peña"},
    {"id": 287, "fin": "2026-10-12T08:58:00", "dc": "1010024740", "nc": "Paula Gómez Cortés", "u": "Universidad Externado de Colombia", "loc": "Puente Aranda", "dp": "1010154625", "np": "Susana Sánchez Herrera"},
    {"id": 288, "fin": "2026-10-11T14:57:00", "dc": "1010024740", "nc": "Paula Gómez Cortés", "u": "Universidad Externado de Colombia", "loc": "Barrios Unidos", "dp": "1010155862", "np": "Jorge Ortiz Peña"},
    {"id": 290, "fin": "2026-10-17T07:32:00", "dc": "1010024740", "nc": "Paula Gómez Cortés", "u": "Universidad Externado de Colombia", "loc": "Santa Fe", "dp": "1010158336", "np": "Alejandra Salazar Vargas"},
    {"id": 291, "fin": "2026-09-13T19:02:00", "dc": "1010024740", "nc": "Paula Gómez Cortés", "u": "Universidad Externado de Colombia", "loc": "Teusaquillo", "dp": "1010159573", "np": "Valentina Quintero Martínez"},
    {"id": 292, "fin": "2026-09-28T15:13:00", "dc": "1010024740", "nc": "Paula Gómez Cortés", "u": "Universidad Externado de Colombia", "loc": "Chapinero", "dp": "1010160810", "np": "Manuela Torres Salazar"},
    {"id": 293, "fin": "2026-08-26T08:56:00", "dc": "1010024740", "nc": "Paula Gómez Cortés", "u": "Universidad Externado de Colombia", "loc": "Barrios Unidos", "dp": "1010162047", "np": "Sara Ortiz Suárez"},
    {"id": 294, "fin": "2026-09-16T08:33:00", "dc": "1010024740", "nc": "Paula Gómez Cortés", "u": "Universidad Externado de Colombia", "loc": "Chapinero", "dp": "1010163284", "np": "Mauricio Jiménez Vargas"}
  ];

  // Generador pseudoaleatorio con semilla
  let semilla = 20261201;
  function rnd() { semilla = (semilla * 1103515245 + 12345) % 2147483648; return semilla / 2147483648; }
  function entre(a, b) { return a + Math.floor(rnd() * (b - a + 1)); }
  function elegir(arr) { return arr[Math.floor(rnd() * arr.length)]; }
  function limitar(x) { return Math.max(1, Math.min(5, x)); }
  const HORA = 3600000;
  function fechaCol(txt) { return new Date(txt + "-05:00"); }   // hora Colombia

  const comentariosBuenos = [
    "Muy puntual y el carro estaba limpio.", "Excelente conductor, muy amable.",
    "Manejó con mucha precaución.", "Buena música y buena conversación.",
    "Llegamos antes de lo esperado.", "Todo perfecto, lo recomiendo."
  ];
  const comentariosMalos = [
    "Llegó tarde al punto de encuentro.", "Manejaba muy rápido.",
    "No respondió los mensajes a tiempo.", "Cambió la ruta sin avisar.",
    "El carro estaba algo desordenado."
  ];
  const respuestas = [
    "¡Gracias! Fue un gusto llevarte.", "Gracias por el comentario, lo tendré en cuenta.",
    "Disculpa la demora, ese día hubo mucho trancón.", "¡Nos vemos en el próximo viaje!"
  ];
  const comentariosConductor = [
    "Pasajero muy puntual.", "Muy respetuoso.", "Llegó un poco tarde al punto de encuentro.",
    "Excelente compañía.", null, null
  ];

  // Cada conductor tiene un "nivel" base para que los promedios varíen
  const nivel = {};
  [...new Set(VIAJES.map(v => v.dc))].sort().forEach(dc => { nivel[dc] = 3.2 + rnd() * 1.7; });

  const resenas = [];
  const calificaciones = [];

  VIAJES.forEach(v => {
    const fin = fechaCol(v.fin);

    // Reseña pasajero -> conductor (~90% de los viajes)
    if (rnd() < 0.9) {
      const calif = limitar(Math.round(nivel[v.dc] + (rnd() - 0.5) * 1.8));
      const creada = new Date(fin.getTime() + entre(1, 72) * HORA);
      const r = {
        id_viaje: v.id,
        documento_conductor: v.dc,
        nombre_conductor: v.nc,
        universidad_conductor: v.u,
        localidad_origen: v.loc,
        documento_pasajero: v.dp,
        nombre_pasajero: v.np,
        calificacion: calif,
        comentario: calif >= 4 ? elegir(comentariosBuenos) : elegir(comentariosMalos),
        estado: "publicada",
        destacada: calif === 5 && rnd() < 0.25,
        fecha_creacion: creada,
        fecha_edicion: null,
        respuesta: null,
        eliminado: null
      };
      if (rnd() < 0.55) {
        r.respuesta = {
          texto: elegir(respuestas),
          fecha_respuesta: new Date(creada.getTime() + entre(1, 48) * HORA),
          fecha_edicion: null
        };
      }
      const x = rnd();
      if (x < 0.05) {
        r.estado = "eliminada"; r.destacada = false;
        r.eliminado = { por: "pasajero", fecha: new Date(creada.getTime() + 3 * 24 * HORA) };
      } else if (x < 0.15 && calif <= 3) {
        r.estado = "eliminada"; r.destacada = false;
        r.eliminado = { por: "conductor", motivo: "Lenguaje ofensivo",
                        fecha: new Date(creada.getTime() + 2 * 24 * HORA) };
      }
      if (r.estado === "publicada" && rnd() < 0.1) {
        r.fecha_edicion = new Date(creada.getTime() + 24 * HORA);
      }
      resenas.push(r);
    }

    // Calificación conductor -> pasajero (~80% de los viajes)
    if (rnd() < 0.8) {
      calificaciones.push({
        id_viaje: v.id,
        documento_conductor: v.dc,
        nombre_conductor: v.nc,
        documento_pasajero: v.dp,
        nombre_pasajero: v.np,
        calificacion: entre(3, 5),
        comentario: elegir(comentariosConductor),
        fecha_creacion: new Date(fin.getTime() + entre(1, 48) * HORA)
      });
    }
  });

  //Conductora de demostración
  // Gabriela Osorio Salazar (1010001237) tiene un caso de cada tipo para
  // poder probar todos los RF en APEX con una sola persona.
  const DEMO = "1010001237";
  const ESCENARIOS = {
    1:  { calif: 5, resp: true,  destacada: true,  txt: "Excelente conductora, muy amable." },  // publicada + respuesta + destacada
    2:  { calif: 4, resp: false, txt: "Muy puntual y el carro estaba limpio." },              // publicada sin respuesta
    3:  { calif: 3, resp: true,  respEditada: true, txt: "Llegó un poco tarde, pero bien." },  // respuesta editada (RF7)
    5:  { calif: 4, resp: false, editada: true, txt: "Buen viaje (editado por el pasajero)." }, // reseña editada (RF2)
    6:  { calif: 2, resp: false, elimPor: "pasajero", txt: "No me gustó la ruta." },           // eliminada por pasajero (RF3)
    7:  { calif: 1, resp: true,  elimPor: "conductor", txt: "Comentario ofensivo de prueba." }, // eliminada por conductor (RF8)
    8:  { calif: 5, resp: true,  txt: "Todo perfecto, lo recomiendo." },
    9:  { calif: 2, resp: false, txt: "Manejaba muy rápido." },
    10: { calif: 4, resp: true,  txt: "Buena música y buena conversación." }
  };
  for (let i = resenas.length - 1; i >= 0; i--) if (resenas[i].documento_conductor === DEMO) resenas.splice(i, 1);
  for (let i = calificaciones.length - 1; i >= 0; i--) if (calificaciones[i].documento_conductor === DEMO) calificaciones.splice(i, 1);
  VIAJES.filter(v => v.dc === DEMO).forEach((v, k) => {
    const e = ESCENARIOS[v.id];
    if (!e) return;
    const fin = fechaCol(v.fin);
    const creada = new Date(fin.getTime() + 5 * HORA);
    const r = {
      id_viaje: v.id, documento_conductor: v.dc, nombre_conductor: v.nc,
      universidad_conductor: v.u, localidad_origen: v.loc,
      documento_pasajero: v.dp, nombre_pasajero: v.np,
      calificacion: e.calif, comentario: e.txt,
      estado: "publicada", destacada: !!e.destacada,
      fecha_creacion: creada,
      fecha_edicion: e.editada ? new Date(creada.getTime() + 24 * HORA) : null,
      respuesta: null, eliminado: null
    };
    if (e.resp) r.respuesta = {
      texto: e.respEditada ? "Disculpa la demora, ese día hubo trancón (respuesta editada)."
                          : "¡Gracias! Fue un gusto llevarte.",
      fecha_respuesta: new Date(creada.getTime() + 6 * HORA),
      fecha_edicion: e.respEditada ? new Date(creada.getTime() + 30 * HORA) : null
    };
    if (e.elimPor === "pasajero")
      r.eliminado = { por: "pasajero", fecha: new Date(creada.getTime() + 48 * HORA) };
    if (e.elimPor === "conductor")
      r.eliminado = { por: "conductor", motivo: "Viola las políticas de convivencia",
                      fecha: new Date(creada.getTime() + 48 * HORA) };
    if (r.eliminado) r.estado = "eliminada";
    resenas.push(r);
    // Calificación de Gabriela a cada pasajero (RF6); una sin comentario
    calificaciones.push({
      id_viaje: v.id, documento_conductor: v.dc, nombre_conductor: v.nc,
      documento_pasajero: v.dp, nombre_pasajero: v.np,
      calificacion: [5, 4, 3, 5, 4, 3, 5, 4, 5][k % 9],
      comentario: k === 1 ? null : elegir(comentariosConductor.filter(c => c)),
      fecha_creacion: new Date(fin.getTime() + 3 * HORA)
    });
  });

  //Limpieza de datos anteriores
  const ids = VIAJES.map(v => v.id);
  const filtroViejo = { $or: [ { id_viaje: { $gte: 900000 } }, { id_viaje: 777 }, { id_viaje: { $in: ids } } ] };
  const b1 = db.resenas.deleteMany(filtroViejo).deletedCount;
  const b2 = db.calificaciones_pasajero.deleteMany(filtroViejo).deletedCount;
  print("Reseñas anteriores borradas:        " + b1);
  print("Calificaciones anteriores borradas: " + b2);

  //Inserción
  db.resenas.insertMany(resenas);
  db.calificaciones_pasajero.insertMany(calificaciones);

  print("Viajes reales usados (Oracle):      " + VIAJES.length);
  print("Reseñas insertadas:                 " + resenas.length);
  print("Calificaciones insertadas:          " + calificaciones.length);
})();
