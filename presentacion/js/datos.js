/* Datos de ejemplo de la presentación. Todo es FICTICIO pero coherente entre escenas.
   No editar desde una escena: si una escena necesita una cifra nueva, la calcula a partir de estas
   o la define en su propio archivo sin contradecir estas. */
window.PROMETEO = {
  ia: "Francesca",
  cliente: {
    nombre: "Industrias Cordillera S.A.S.",   // empresa ficticia
    usuaria: "Laura Restrepo",
    cargo: "Gerente Nacional de Talento Humano",
    trabajadores: 3860,
    corte: "30 de noviembre de 2026"
  },
  /* 14 sedes. emo = % trabajadores con examen médico ocupacional vigente;
     cap = % de avance en capacitaciones asignadas; cal = % de cumplimiento del sistema de calidad */
  sedes: [
    {id:"bog", ciudad:"Bogotá",        lat:4.711,  lon:-74.072, trab:1120, emo:96, cap:81, cal:95},
    {id:"med", ciudad:"Medellín",      lat:6.244,  lon:-75.581, trab:540,  emo:94, cap:77, cal:93},
    {id:"cal", ciudad:"Cali",          lat:3.452,  lon:-76.532, trab:410,  emo:91, cap:74, cal:92},
    {id:"baq", ciudad:"Barranquilla",  lat:10.964, lon:-74.796, trab:330,  emo:88, cap:69, cal:90},
    {id:"ctg", ciudad:"Cartagena",     lat:10.391, lon:-75.479, trab:240,  emo:85, cap:63, cal:88},
    {id:"buc", ciudad:"Bucaramanga",   lat:7.119,  lon:-73.122, trab:210,  emo:93, cap:79, cal:94},
    {id:"per", ciudad:"Pereira",       lat:4.813,  lon:-75.696, trab:160,  emo:95, cap:83, cal:91},
    {id:"man", ciudad:"Manizales",     lat:5.070,  lon:-75.513, trab:120,  emo:97, cap:86, cal:96},
    {id:"iba", ciudad:"Ibagué",        lat:4.438,  lon:-75.232, trab:130,  emo:90, cap:72, cal:89},
    {id:"vil", ciudad:"Villavicencio", lat:4.142,  lon:-73.626, trab:150,  emo:78, cap:58, cal:84},
    {id:"nei", ciudad:"Neiva",         lat:2.927,  lon:-75.281, trab:110,  emo:89, cap:70, cal:87},
    {id:"pas", ciudad:"Pasto",         lat:1.213,  lon:-77.281, trab:90,   emo:92, cap:75, cal:90},
    {id:"cuc", ciudad:"Cúcuta",        lat:7.893,  lon:-72.508, trab:140,  emo:81, cap:61, cal:86},
    {id:"sma", ciudad:"Santa Marta",   lat:11.241, lon:-74.205, trab:110,  emo:87, cap:66, cal:88}
  ],
  ocupasalud: {
    emoRealizados2026: 3412,
    aptitud: {aptos:88, conRestricciones:9, aplazados:3},          // % de conceptos emitidos
    porVencer30dias: 186,
    vencidos: 74,
    sve: [                                                           // sistemas de vigilancia epidemiológica
      {nombre:"Osteomuscular", personas:412},
      {nombre:"Cardiovascular", personas:238},
      {nombre:"Conservación auditiva", personas:155},
      {nombre:"Psicosocial", personas:96}
    ],
    acreditaciones: ["IPS de salud ocupacional", "CRC acreditado ante ONAC"]
  },
  ahdo: {
    catalogo: 6000,                // cursos gratuitos disponibles
    inscripciones: 5940,
    completadas: 72,               // %
    horas: 18400,
    certMintrabajo: 1120,          // certificados del catálogo válido ante el Ministerio del Trabajo (pagos)
    otrosCertificados: 2310,
    /* Cursos REALES del catálogo público de www.ahdollc.com (revisado el 16 de diciembre de 2026). h = horas */
    top: ["Inducción y Reinducción en Seguridad y Salud en el Trabajo", "Primeros Auxilios", "Manejo Defensivo y Seguridad Vial", "Control del Fuego y Manejo de Extintores", "Lineamientos de Auditoría del Sistema de Gestión de la Seguridad y Salud en el Trabajo SGSST"],
    categorias: ["Alimentos e Higiene", "Desarrollo Humano", "HSEQ y Consultoría", "Riesgo Psicosocial", "Seguridad Vial", "Seguridad y Salud en el Trabajo SST", "Tareas de Alto Riesgo"],
    cursos: [
      {n:"Buenas Prácticas para la Manipulación de Alimentos", c:"Alimentos e Higiene", h:6},
      {n:"Buenas Prácticas de Manufactura (BPM) para Plantas Procesadoras de Carne", c:"Alimentos e Higiene", h:8},
      {n:"Buenas Prácticas de Manufactura (BPM) para Transporte de Carne", c:"Alimentos e Higiene", h:22},
      {n:"Buenas Prácticas de Manufactura (BPM) para Expendio y Almacenamiento de Carne", c:"Alimentos e Higiene", h:2},
      {n:"Atención y Servicio al Cliente", c:"Desarrollo Humano", h:24},
      {n:"16PF – Test de los 16 Factores de la Personalidad", c:"Desarrollo Humano", h:1},
      {n:"Evaluación de Personalidad y Motivación (EPI)", c:"Desarrollo Humano", h:1},
      {n:"Lineamientos de Auditoría del Sistema de Gestión de la Seguridad y Salud en el Trabajo SGSST", c:"HSEQ y Consultoría", h:24},
      {n:"Control del Fuego y Manejo de Extintores", c:"HSEQ y Consultoría", h:8},
      {n:"Primeros Auxilios", c:"HSEQ y Consultoría", h:10},
      {n:"Rescate Vehicular", c:"HSEQ y Consultoría", h:8},
      {n:"Manejo Seguro del Vidrio", c:"HSEQ y Consultoría", h:4},
      {n:"Cuestionario SRQ + CIE-10 (Tamizaje en Salud Mental)", c:"Riesgo Psicosocial", h:1},
      {n:"Cuestionario de Estrategias de Afrontamiento (COPE)", c:"Riesgo Psicosocial", h:1},
      {n:"Manejo Defensivo y Seguridad Vial", c:"Seguridad Vial", h:22},
      {n:"Auxiliar de Tráfico", c:"Seguridad Vial", h:12},
      {n:"Mecánica Básica Automotriz", c:"Seguridad Vial", h:16},
      {n:"Prueba Teórico Práctica de Manejo", c:"Seguridad Vial", h:10},
      {n:"Prueba Psicológica para Conductores", c:"Seguridad Vial", h:1},
      {n:"Inducción y Reinducción en Seguridad y Salud en el Trabajo", c:"Seguridad y Salud en el Trabajo SST", h:12},
      {n:"Manejo Seguro de Sustancias Químicas Según el Sistema Globalmente Armonizado", c:"Seguridad y Salud en el Trabajo SST", h:24},
      {n:"Teórico Práctico de Operación Segura de Montacargas", c:"Tareas de Alto Riesgo", h:8},
      {n:"Reentrenamiento en Manejo, Transporte y Almacenamiento de Sustancias Peligrosas", c:"Tareas de Alto Riesgo", h:8},
      {n:"Prueba Psicológica para Trabajo en Alturas", c:"Tareas de Alto Riesgo", h:1},
      {n:"Prueba Psicológica para Espacios Confinados", c:"Tareas de Alto Riesgo", h:1},
      {n:"Prueba Psicológica para Trabajo con Riesgo Eléctrico", c:"Tareas de Alto Riesgo", h:1},
      {n:"Prueba Psicológica para Detección de Fobias y Vértigos", c:"Tareas de Alto Riesgo", h:1}
    ],
    /* Lo que dice el sitio: aprendizaje asincrónico, sin detener la operación; doble certificación al aprobar,
       con código de verificación en línea y respaldo ante el Ministerio; planes: cursos individuales,
       membresía anual y paquete de cursos para empresas (rutas personalizadas y panel de seguimiento del equipo). */
    planes: ["Cursos individuales", "Membresía anual", "Paquete de cursos para empresas"]
  },
  cuality: {
    cumplimiento: 91,              // %
    auditorias: {programadas:22, cerradas:20},
    noConformidades: {abiertas:17, cerradas:64},
    matricesPeligros: {actualizadas:12, total:14},
    manualesFunciones: {vigentes:118, total:126}
  },
  conecta: {
    mensajes: 8200,
    respuesta: 78,                 // % tasa de respuesta a encuestas
    encuestasActivas: 6,
    canal: "WhatsApp"
  },
  /* Facturación electrónica de los servicios del grupo a este cliente (cifras en pesos colombianos, ficticias) */
  facturacion: {
    facturas2026: 214,
    valor2026: 1486000000,
    aceptadasDian: 99.5,           // % validadas por la DIAN sin rechazo
    pendientesPago: 18,
    valorPendiente: 96400000,
    vencidas: 3,
    diasPromedioPago: 27,
    porEmpresa: [{e:"Ocupasalud", v:842000000}, {e:"AHDO", v:318000000}, {e:"Cuality", v:241000000}, {e:"Conecta", v:85000000}]
  },
  /* Estado de cada capacidad para la hoja de ruta: "disponible" | "desarrollo" | "proximamente" */
  estado: {
    ocupasalud:"disponible", ahdo:"disponible", cuality:"disponible", conecta:"disponible",
    informes:"desarrollo", francesca:"disponible", panelUnificado:"desarrollo", facturacion:"desarrollo",
    cm:"proximamente", prevent:"proximamente", transfors:"proximamente", seguros:"proximamente", autoaprender:"proximamente"
  }
};
