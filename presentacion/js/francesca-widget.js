/* Francesca en todas las escenas.
   - Si existe #francesca-col y la ventana mide al menos 1280 px: panel fijo y siempre visible en esa columna.
   - Si no: botón flotante que abre un panel lateral. Cambia de modo al redimensionar la ventana.
   - Si #francesca-col tiene el atributo data-aw-propio, la escena usa esa columna para otra cosa y Francesca no se dibuja.
   Respuestas guionizadas según la escena (document.body.dataset.escena) y palabras clave, con cifras de window.PROMETEO.
   Sin datos.js responde con texto genérico. Estilos propios con prefijo "aw-". */
(() => {
  if (window.__francescaWidget) return;
  window.__francescaWidget = true;

  const iniciar = () => {
  const col = document.getElementById("francesca-col");
  if (col && col.hasAttribute("data-aw-propio")) return;

  const P = window.PROMETEO || null;
  const NOMBRE = (P && P.ia) || "Francesca";
  const n = x => Number(x).toLocaleString("es-CO");
  const mill = v => "$" + (v / 1e6).toLocaleString("es-CO", {maximumFractionDigits: 1}) + " millones";
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const lista = a => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " y " + a[a.length - 1];

  const DESTELLO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5c.5 4.6 2.6 7.6 7.5 9.5-4.9 1.9-7 4.9-7.5 9.5-.5-4.6-2.6-7.6-7.5-9.5 4.9-1.9 7-4.9 7.5-9.5Z" fill="currentColor"/><path d="M19 2.8c.2 1.6.9 2.5 2.4 3-1.5.5-2.2 1.4-2.4 3-.2-1.6-.9-2.5-2.4-3 1.5-.5 2.2-1.4 2.4-3Z" fill="currentColor" opacity=".7"/></svg>';
  const CERRAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
  const ENVIAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12 20 4l-6 16-2.5-6.5L4 12Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>';
  const ESCUDO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 5 6v5.5c0 4.3 3 7.9 7 9.5 4-1.6 7-5.2 7-9.5V6l-7-3Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="m9 12 2.2 2.2L15.5 10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const ALERTA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4 2.8 19.5h18.4L12 4Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 10v4.5M12 17.2v.1" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
  const DATO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M6.5 16v-4m5.5 4V7m5.5 9v-6" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>';

  /* ---------- cálculos a partir de datos.js ---------- */
  const sedes = P ? P.sedes : [];
  const pond = k => Math.round(sedes.reduce((a, s) => a + s[k] * s.trab, 0) / sedes.reduce((a, s) => a + s.trab, 0));
  const orden = k => [...sedes].sort((a, b) => a[k] - b[k]);
  const brechas = () => sedes.filter(s => s.emo < 88 && s.cap < 70).sort((a, b) => a.emo - b.emo);
  const critica = () => [...sedes].sort((a, b) => (a.emo + a.cap + a.cal) - (b.emo + b.cap + b.cal))[0];
  const NOM_ESTADO = {ocupasalud:"Ocupasalud", ahdo:"Capacitaciones", cuality:"Cuality", conecta:"Conecta", informes:"informes", francesca:NOMBRE, panelUnificado:"dashboard unificado", facturacion:"facturación", cm:"CM", prevent:"Prevent", transfors:"Transfors", seguros:"Seguros", autoaprender:"Autoaprender"};
  const porEstado = e => Object.keys(P.estado).filter(k => P.estado[k] === e).map(k => NOM_ESTADO[k] || k);

  /* ---------- respuestas (cortas: unas 25 palabras como máximo, salvo la tabla) ---------- */
  const R = {
    quees: {mod: ["Plataforma Prometeo"], fn: () =>
      `Soy ${NOMBRE}, la IA del Grupo Prometeo. Cruzo los datos de todas las empresas y solo le muestro lo que usted tiene permiso de ver.`},
    resumen: {mod: ["Ocupasalud", "AHDO", "Cuality"], fn: () =>
      `${n(P.cliente.trabajadores)} trabajadores en ${sedes.length} sedes: <b>${pond("emo")} %</b> con examen vigente, <b>${pond("cap")} %</b> de avance en cursos y <b>${P.cuality.cumplimiento} %</b> en calidad.`},
    sedeCritica: {mod: ["Ocupasalud", "AHDO", "Cuality"], fn: () => {
      const s = critica();
      return `<b>${s.ciudad}</b>: ${s.emo} % de exámenes vigentes, ${s.cap} % de avance en cursos y ${s.cal} % en calidad. Las tres cifras están bajo el promedio.`;
    }},
    brechas: {mod: ["Ocupasalud", "AHDO"], fn: () => {
      const b = brechas();
      return `${b.length} sedes están bajo el 88 % en exámenes y el 70 % en cursos:<table class="aw-tabla"><thead><tr><th>Sede</th><th>Exámenes</th><th>Cursos</th></tr></thead><tbody>${
        b.map(s => `<tr><td>${s.ciudad}</td><td>${s.emo} %</td><td>${s.cap} %</td></tr>`).join("")}</tbody></table>`;
    }},
    vencidos: {mod: ["Ocupasalud"], fn: () =>
      `Hay <b>${n(P.ocupasalud.vencidos)} exámenes vencidos</b> y ${n(P.ocupasalud.porVencer30dias)} por vencer en 30 días. ¿Preparo un recordatorio por Conecta?`},
    aptitud: {mod: ["Ocupasalud"], fn: () => {
      const a = P.ocupasalud.aptitud;
      return `Conceptos de 2026: <b>${a.aptos} %</b> aptos, ${a.conRestricciones} % con restricciones y ${a.aplazados} % aplazados. Veo conceptos de aptitud, nunca diagnósticos.`;
    }},
    sve: {mod: ["Ocupasalud"], fn: () =>
      `En vigilancia epidemiológica: ${lista(P.ocupasalud.sve.map(v => `${v.nombre.toLowerCase()} <b>${n(v.personas)}</b>`))} personas.`},
    ahdo: {mod: ["AHDO"], fn: () => {
      const a = P.ahdo;
      return `${n(a.inscripciones)} inscripciones, <b>${a.completadas} %</b> completadas y ${n(a.horas)} horas. ${n(a.certMintrabajo)} certificados válidos ante el Ministerio del Trabajo.`;
    }},
    topCursos: {mod: ["AHDO"], fn: () =>
      `Los más tomados: ${lista(P.ahdo.top.slice(0, 3).map(t => `<b>${esc(t)}</b>`))}.`},
    capBaja: {mod: ["AHDO"], fn: () => {
      const b = orden("cap").filter(s => s.cap < 70);
      return `Bajo el 70 % de avance: ${lista(b.map(s => `${s.ciudad} <b>${s.cap} %</b>`))}.`;
    }},
    cuality: {mod: ["Cuality"], fn: () => {
      const c = P.cuality;
      return `Cumplimiento del <b>${c.cumplimiento} %</b>. ${c.auditorias.cerradas} de ${c.auditorias.programadas} auditorías cerradas y ${c.noConformidades.abiertas} no conformidades abiertas.`;
    }},
    calidadBaja: {mod: ["Cuality"], fn: () =>
      `Menor cumplimiento: ${lista(orden("cal").slice(0, 3).map(s => `${s.ciudad} <b>${s.cal} %</b>`))}.`},
    conecta: {mod: ["Conecta"], fn: () => {
      const c = P.conecta;
      return `${n(c.mensajes)} mensajes por ${c.canal} y <b>${c.respuesta} %</b> de respuesta a encuestas. Hay ${c.encuestasActivas} encuestas activas.`;
    }},
    recordatorio: {mod: ["Conecta", "Ocupasalud"], fn: () =>
      `Borrador listo para ${n(P.ocupasalud.porVencer30dias)} trabajadores, sin información médica. Solo se envía cuando usted lo apruebe.`},
    seguridad: {mod: ["Plataforma Prometeo"], fn: () =>
      `Solo muestro lo que su usuario puede ver. No veo diagnósticos, sus datos no entrenan modelos y cada consulta queda registrada.`},
    entrenamiento: {mod: ["Plataforma Prometeo"], fn: () =>
      `No. Sus datos no entrenan modelos de IA: solo los uso para responder sus consultas, y cada consulta queda registrada.`},
    diagnostico: {mod: ["Ocupasalud"], fn: () =>
      `No puedo darle diagnósticos: la historia clínica es reservada según la Resolución 1843 de 2025. Sí puedo mostrarle el <b>concepto de aptitud</b>.`},
    informes: {mod: ["Ocupasalud", "Cuality", "AHDO"], fn: () =>
      `Genero informes de Ocupasalud, Cuality y Capacitaciones por sede y periodo, con gráficas y conclusiones listas para el comité.`},
    hojaRuta: {mod: ["Plataforma Prometeo"], fn: () =>
      `Disponible: ${lista(porEstado("disponible"))}. En desarrollo: ${lista(porEstado("desarrollo"))}.`},
    facturas: {mod: ["Facturación"], fn: () => {
      const f = P.facturacion;
      return `${n(f.facturas2026)} facturas en 2026 por <b>${mill(f.valor2026)}</b>. El ${String(f.aceptadasDian).replace(".", ",")} % fue aceptado por la DIAN sin rechazo.`;
    }},
    pendientes: {mod: ["Facturación"], fn: () => {
      const f = P.facturacion;
      return `${f.pendientesPago} facturas pendientes por <b>${mill(f.valorPendiente)}</b>; ${f.vencidas} están vencidas. Pago promedio: ${f.diasPromedioPago} días.`;
    }},
    porEmpresa: {mod: ["Facturación"], fn: () =>
      `Facturado en 2026: ${lista(P.facturacion.porEmpresa.map(x => `${x.e} <b>${mill(x.v)}</b>`))}.`},
    sede: {mod: ["Ocupasalud", "AHDO", "Cuality"], fn: s =>
      `<b>${s.ciudad}</b>, ${n(s.trab)} trabajadores: ${s.emo} % exámenes vigentes, ${s.cap} % avance en cursos y ${s.cal} % en calidad.`}
  };

  const PREG = {
    quees: `¿Qué es ${NOMBRE}?`, resumen: "¿Cómo vamos en general?", sedeCritica: "¿Qué sede requiere más atención?",
    brechas: "¿Qué sedes tienen brechas?", vencidos: "¿Cuántos exámenes están vencidos?", aptitud: "¿Cómo están los conceptos de aptitud?",
    sve: "¿Qué vigilancias están activas?", ahdo: "¿Cómo va la capacitación?", topCursos: "¿Qué cursos toman más?",
    capBaja: "¿Qué sedes van atrasadas en cursos?", cuality: "¿Cómo está la calidad?", calidadBaja: "¿Qué sedes tienen menor cumplimiento?",
    conecta: "¿Cómo responden por WhatsApp?", recordatorio: "Prepare un recordatorio de exámenes", seguridad: "¿Cómo protege mi información?",
    entrenamiento: "¿Usan nuestros datos para entrenar la IA?", diagnostico: "¿Qué diagnóstico tiene un trabajador?",
    informes: "¿Qué informes puede generar?", hojaRuta: "¿Qué está disponible hoy?",
    facturas: "¿Cuánto hemos facturado?", pendientes: "¿Qué facturas están pendientes?", porEmpresa: "¿Cuánto factura cada empresa?"
  };

  const SUGERIDAS = {
    panel: ["brechas", "sedeCritica", "vencidos"],
    informes: ["informes", "capBaja", "calidadBaja"],
    ocupasalud: ["vencidos", "aptitud", "sve"],
    ahdo: ["ahdo", "capBaja", "topCursos"],
    cuality: ["cuality", "calidadBaja"],
    conecta: ["conecta", "recordatorio"],
    facturacion: ["pendientes", "porEmpresa", "facturas"],
    seguridad: ["seguridad", "diagnostico", "entrenamiento"],
    cierre: ["hojaRuta", "quees"],
    francesca: ["seguridad", "entrenamiento", "resumen"]
  };

  /* "En esta pantalla": 1 o 2 hallazgos por escena, como cifra grande + frase corta. [tipo, cifra, texto] */
  const pct = v => `${String(v).replace(".", ",")} %`;
  const VEO = {
    panel: () => {
      const s = critica();
      return [["alerta", pct(s.emo), `${s.ciudad}: menor cobertura de exámenes`],
              ["dato", n(P.ocupasalud.porVencer30dias), "exámenes vencen en 30 días"]];
    },
    informes: () => {
      const s = orden("emo")[0];
      return [["alerta", pct(s.emo), `${s.ciudad}: menor cobertura de exámenes`],
              ["dato", pct(P.ocupasalud.aptitud.conRestricciones), "aptos con restricciones"]];
    },
    ocupasalud: () => [["alerta", n(P.ocupasalud.vencidos), "exámenes vencidos"],
                       ["dato", n(P.ocupasalud.porVencer30dias), "vencen en 30 días"]],
    ahdo: () => {
      const b = orden("cap").filter(s => s.cap < 70);
      return [["alerta", String(b.length), `sedes bajo el 70 % de avance`],
              ["dato", pct(b[0].cap), `${b[0].ciudad}, la más atrasada`]];
    },
    cuality: () => {
      const c = P.cuality, faltan = c.matricesPeligros.total - c.matricesPeligros.actualizadas;
      return [["alerta", String(faltan), `matrices pendientes: ${lista(orden("cal").slice(0, faltan).map(s => s.ciudad))}`],
              ["dato", String(c.noConformidades.abiertas), "no conformidades abiertas"]];
    },
    conecta: () => [["dato", pct(P.conecta.respuesta), `responden por ${P.conecta.canal}`],
                    ["dato", String(P.conecta.encuestasActivas), "encuestas activas"]],
    facturacion: () => {
      const f = P.facturacion;
      return [["alerta", String(f.vencidas), "facturas vencidas"],
              ["dato", mill(f.valorPendiente).replace(" millones", " M"), "pendiente por cobrar"]];
    },
    seguridad: () => [["dato", "0", "diagnósticos visibles para la empresa"],
                      ["dato", "100 %", "de las consultas registradas"]],
    cierre: () => [["dato", String(porEstado("disponible").length), "módulos disponibles hoy"]],
    francesca: () => [["dato", String(sedes.length), `sedes y ${n(P.cliente.trabajadores)} trabajadores en una respuesta`]]
  };

  const REGLAS = [
    [/diagnost|historia clinica|enfermedad|que tiene el trabajador/, "diagnostico"],
    [/entren/, "entrenamiento"],
    [/segur|privacid|proteg|permiso|confidencial/, "seguridad"],
    [/recordatorio|record/, "recordatorio"],
    [/pendiente.*(factur|pago)|(factur|pago).*pendient|vencid.*factur|cartera|deuda/, "pendientes"],
    [/cada empresa|por empresa/, "porEmpresa"],
    [/factur|dian|cobro|valor/, "facturas"],
    [/aptitud|apto|restriccion/, "aptitud"],
    [/vigilancia|sve|cardio|osteo|auditiv|psicosocial/, "sve"],
    [/brecha|varias|cruz/, "brechas"],
    [/vencid|por vencer|examen|emo\b/, "vencidos"],
    [/(curso|capacit).*(baj|atras|pendient)|(baj|atras|pendient).*(curso|capacit)/, "capBaja"],
    [/mas tomad|populares|que cursos/, "topCursos"],
    [/curso|capacit|ahdo|certific|formacion/, "ahdo"],
    [/(calidad|cumplimiento).*(baj|menor|peor)/, "calidadBaja"],
    [/calidad|auditor|conformidad|matriz|manual|cuality/, "cuality"],
    [/whatsapp|mensaje|encuesta|conecta/, "conecta"],
    [/informe|reporte/, "informes"],
    [/hoy|ruta|proxim|cuando|desarrollo|disponible/, "hojaRuta"],
    [/atencion|critica|peor sede|preocup/, "sedeCritica"],
    [/resumen|general|como vamos|indicador|dashboard|panel/, "resumen"],
    [/quien eres|que eres|francesca|hola|ayuda/, "quees"]
  ];

  function responder(clave, extra) {
    const r = R[clave];
    if (!P || (clave.match(/^(facturas|pendientes|porEmpresa)$/) && !P.facturacion))
      return {html: `Cuando la plataforma esté conectada a sus datos, aquí verá las cifras de ${lista(r.mod)}.`, mod: r.mod};
    return {html: r.fn(extra), mod: r.mod};
  }
  function interpretar(texto) {
    const t = norm(texto);
    if (P) {
      const s = sedes.find(x => t.includes(norm(x.ciudad)));
      if (s && !/diagnost|historia/.test(t)) return responder("sede", s);
    }
    const regla = REGLAS.find(([re]) => re.test(t));
    if (regla) return responder(regla[1]);
    return {html: "Aún no tengo esa respuesta en la demostración. Pregúnteme por exámenes, cursos, calidad, mensajes, facturas o una sede.", mod: []};
  }

  /* ---------- estilos ---------- */
  const css = `
.aw-boton{position:fixed;right:clamp(14px,2vw,28px);bottom:clamp(14px,2vw,28px);z-index:60;display:flex;align-items:center;gap:10px;height:60px;padding:0 22px 0 16px;border:0;border-radius:999px;
  background:#2b1d0e;color:#fffddc;font:700 21px/1 "Barlow Condensed","Arial Narrow",sans-serif;letter-spacing:.3px;box-shadow:0 14px 30px -10px rgba(43,29,14,.55),0 0 0 4px rgba(252,225,170,.9);cursor:pointer}
.aw-boton[hidden]{display:none}
.aw-boton svg{width:28px;height:28px;color:#fce1aa}
.aw-boton:hover{background:#3d2a14}
.aw-boton:focus-visible,.aw-panel :focus-visible{outline:3px solid #cd952d;outline-offset:3px}
.aw-boton[aria-expanded=true]{opacity:0;pointer-events:none}
.aw-fondo{position:fixed;inset:0;z-index:69;background:rgba(43,29,14,.28);opacity:0;pointer-events:none;transition:opacity .25s}
.aw-panel{position:fixed;top:0;right:0;bottom:0;z-index:70;width:min(400px,100vw);display:flex;flex-direction:column;background:#fffddc;border-left:1px solid #e9d6a8;
  box-shadow:-24px 0 50px -20px rgba(43,29,14,.45);transform:translateX(102%);visibility:hidden;transition:transform .32s cubic-bezier(.2,.8,.2,1),visibility 0s .32s;font:16px/1.45 "Figtree",system-ui,sans-serif;color:#2b1d0e}
.aw-abierto .aw-panel{transform:none;visibility:visible;transition:transform .32s cubic-bezier(.2,.8,.2,1)}
.aw-abierto .aw-fondo{opacity:1;pointer-events:auto}
.aw-panel.aw-en-col{position:static;transform:none;visibility:visible;transition:none;width:auto;flex:1;min-height:0;box-shadow:none;border:0}
.aw-en-col .aw-cerrar{display:none}
.aw-cab{display:flex;align-items:center;gap:12px;padding:14px 16px 14px 18px;background:#2b1d0e;color:#fffddc;flex:none}
.aw-ico{width:44px;height:44px;border-radius:12px;display:grid;place-items:center;background:linear-gradient(160deg,#cd952d,#94622f);color:#fffddc;flex:none}
.aw-ico svg{width:27px;height:27px}
.aw-cab h2{margin:0;font:700 27px/1 "Barlow Condensed","Arial Narrow",sans-serif;color:#fffddc}
.aw-cab p{margin:3px 0 0;font-size:15px;line-height:1.2;color:#fce1aa}
.aw-cerrar{margin-left:auto;width:44px;height:44px;border-radius:10px;border:1px solid rgba(252,225,170,.35);background:transparent;color:#fffddc;display:grid;place-items:center;cursor:pointer;flex:none}
.aw-cerrar svg{width:22px;height:22px}
.aw-veo{margin:16px 14px 0;flex:none}
.aw-veo h3{margin:0 0 8px;font:600 15px/1.2 "Figtree",system-ui,sans-serif;color:#7a5a30}
.aw-veo ul{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.aw-veo li{display:grid;grid-template-columns:auto 1fr;align-items:center;gap:14px;padding:12px 14px;border-radius:14px;background:#fff;border:1px solid #e9d6a8;font-size:16px;line-height:1.3}
.aw-veo li b{font:700 38px/1 "Barlow Condensed","Arial Narrow",sans-serif;color:#94622f;font-variant-numeric:tabular-nums;white-space:nowrap}
.aw-veo li.aw-alerta{background:#fff6f1;border-color:#efc2ab}
.aw-veo li.aw-alerta b{color:#a3360f;display:flex;align-items:center;gap:6px}
.aw-veo li.aw-alerta b svg{width:20px;height:20px}
.aw-sug{display:flex;flex-wrap:wrap;gap:8px;padding:12px 14px 4px;flex:none}
.aw-sug button{min-height:40px;padding:7px 13px;border-radius:999px;border:1.5px solid #caac70;background:#fff;color:#7a4f22;font:600 15px/1.25 "Figtree",system-ui,sans-serif;text-align:left;cursor:pointer}
.aw-sug button:hover{background:#fce1aa;border-color:#c0923e}
.aw-msjs{flex:1;min-height:60px;overflow-y:auto;padding:12px 14px;display:flex;flex-direction:column;gap:10px;overscroll-behavior:contain}
.aw-m{max-width:92%;padding:10px 13px;border-radius:14px;font-size:16px;line-height:1.45}
.aw-m b{font-weight:700}
.aw-u{align-self:flex-end;background:#fce1aa;border-bottom-right-radius:4px}
.aw-a{align-self:flex-start;background:#fff;border:1px solid #e9d6a8;border-bottom-left-radius:4px}
.aw-fuente{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-top:8px;padding-top:7px;border-top:1px dashed #e9d6a8;font-size:15px;color:#5c4426}
.aw-fuente span{padding:1px 9px;border-radius:999px;background:#fffddc;border:1px solid #e9d6a8;font-weight:600;color:#7a4f22}
.aw-tabla{width:100%;border-collapse:collapse;margin-top:8px;font-size:15px}
.aw-tabla th{text-align:left;font-weight:600;color:#5c4426;padding:0 8px 4px 0;border-bottom:1px solid #e9d6a8}
.aw-tabla td{padding:4px 8px 4px 0;border-bottom:1px solid #f3e6c4;font-variant-numeric:tabular-nums}
.aw-tabla td:first-child{font-weight:600}
.aw-pensando{display:inline-flex;gap:5px;padding:14px 16px}
.aw-pensando i{width:7px;height:7px;border-radius:50%;background:#c0923e;animation:aw-p 1s infinite ease-in-out}
.aw-pensando i:nth-child(2){animation-delay:.15s}.aw-pensando i:nth-child(3){animation-delay:.3s}
@keyframes aw-p{40%{transform:translateY(-5px);opacity:.5}}
.aw-form{display:flex;gap:8px;padding:12px 14px;border-top:1px solid #e9d6a8;background:#fff;flex:none}
.aw-form input{flex:1;height:48px;padding:0 14px;border-radius:12px;border:1.5px solid #e9d6a8;background:#fffeea;font:16px "Figtree",system-ui,sans-serif;color:#2b1d0e}
.aw-form input::placeholder{color:#7a6142}
.aw-form button{width:48px;height:48px;border-radius:12px;border:0;background:linear-gradient(180deg,#cd952d,#c0923e);color:#2b1d0e;display:grid;place-items:center;cursor:pointer;flex:none}
.aw-form button svg{width:22px;height:22px}
.aw-pie{display:flex;gap:8px;align-items:center;margin:0;padding:0 14px 12px;background:#fff;font-size:15px;line-height:1.3;color:#5c4426;flex:none}
.aw-pie svg{width:20px;height:20px;flex:none;color:#94622f}
.aw-oculto{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
@media(max-width:520px){.aw-boton{height:54px;padding:0 18px 0 13px;font-size:19px}.aw-m{max-width:96%}}
@media(max-height:820px){.aw-veo li:nth-child(2){display:none}}
@media(prefers-reduced-motion:reduce){.aw-panel,.aw-fondo,.aw-abierto .aw-panel{transition:none}.aw-pensando i{animation:none}}
`;
  const estilo = document.createElement("style");
  estilo.id = "aw-estilos";
  estilo.textContent = css;
  document.head.appendChild(estilo);

  /* ---------- estructura ---------- */
  const escena = document.body.dataset.escena || "";
  const veo = (P && VEO[escena]) ? VEO[escena]() : [];
  const raiz = document.createElement("div");
  raiz.className = "aw";
  raiz.setAttribute("data-aw", "");
  raiz.innerHTML = `
<button class="aw-boton" type="button" aria-expanded="false" aria-controls="aw-panel">${DESTELLO}<span>${esc(NOMBRE)}</span></button>
<div class="aw-fondo"></div>
<section class="aw-panel" id="aw-panel" data-aw aria-labelledby="aw-titulo">
  <header class="aw-cab">
    <div class="aw-ico">${DESTELLO}</div>
    <div><h2 id="aw-titulo">${esc(NOMBRE)}</h2><p>IA del Grupo Prometeo</p></div>
    <button class="aw-cerrar" type="button" aria-label="Cerrar ${esc(NOMBRE)}">${CERRAR}</button>
  </header>
  ${veo.length ? `<section class="aw-veo" aria-labelledby="aw-veo-t"><h3 id="aw-veo-t">En esta pantalla</h3><ul>${
    veo.map(([tipo, cifra, txt]) => `<li class="aw-${tipo}"><b>${tipo === "alerta" ? ALERTA : ""}${esc(cifra)}</b><span>${esc(txt)}</span></li>`).join("")}</ul></section>` : ""}
  <div class="aw-sug" aria-label="Preguntas sugeridas"></div>
  <div class="aw-msjs" aria-live="polite"></div>
  <form class="aw-form" autocomplete="off">
    <label class="aw-oculto" for="aw-entrada">Escriba su pregunta</label>
    <input id="aw-entrada" type="text" placeholder="Pregúntele a ${esc(NOMBRE)}…" maxlength="200">
    <button type="submit" aria-label="Enviar pregunta">${ENVIAR}</button>
  </form>
  <p class="aw-pie">${ESCUDO}<span>Solo ve sus permisos. Todo queda registrado.</span></p>
</section>`;
  document.body.appendChild(raiz);

  const boton = raiz.querySelector(".aw-boton");
  const fondo = raiz.querySelector(".aw-fondo");
  const panel = raiz.querySelector(".aw-panel");
  const msjs = panel.querySelector(".aw-msjs");
  const sug = panel.querySelector(".aw-sug");
  const form = panel.querySelector(".aw-form");
  const entrada = panel.querySelector("#aw-entrada");
  const rapido = matchMedia("(prefers-reduced-motion: reduce)");
  const ancho = matchMedia("(min-width: 1280px)");
  let ocupado = false, fijo = false;

  sug.innerHTML = (SUGERIDAS[escena] || ["resumen", "quees"]).slice(0, 2).map(k => `<button type="button" data-k="${k}">${esc(PREG[k])}</button>`).join("");

  function burbuja(clase, html) {
    const d = document.createElement("div");
    d.className = "aw-m " + clase;
    d.innerHTML = html;
    msjs.appendChild(d);
    msjs.scrollTop = msjs.scrollHeight;
    return d;
  }
  function preguntar(texto, r) {
    if (ocupado) return;
    ocupado = true;
    burbuja("aw-u", esc(texto));
    const p = burbuja("aw-a aw-pensando", "<i></i><i></i><i></i>");
    p.setAttribute("aria-label", NOMBRE + " está escribiendo");
    setTimeout(() => {
      p.remove();
      burbuja("aw-a", r.html + (r.mod.length ? `<div class="aw-fuente">Dato de ${r.mod.map(m => `<span>${esc(m)}</span>`).join("")}</div>` : ""));
      ocupado = false;
    }, rapido.matches ? 0 : 600);
  }
  sug.addEventListener("click", e => {
    const b = e.target.closest("button[data-k]");
    if (b) preguntar(b.textContent, responder(b.dataset.k));
  });
  form.addEventListener("submit", e => {
    e.preventDefault();
    const t = entrada.value.trim();
    if (!t) return;
    entrada.value = "";
    preguntar(t, interpretar(t));
  });

  /* ---------- modos: columna fija o botón flotante ---------- */
  function abrir() {
    if (fijo) { entrada.focus({preventScroll: true}); return; }
    raiz.classList.add("aw-abierto");
    boton.setAttribute("aria-expanded", "true");
    setTimeout(() => entrada.focus({preventScroll: true}), rapido.matches ? 0 : 200);
  }
  function cerrar() {
    if (fijo) return;
    raiz.classList.remove("aw-abierto");
    boton.setAttribute("aria-expanded", "false");
    boton.focus({preventScroll: true});
  }
  function modo() {
    fijo = !!col && ancho.matches;
    raiz.classList.remove("aw-abierto");
    boton.setAttribute("aria-expanded", "false");
    boton.hidden = fijo;
    fondo.hidden = fijo;
    panel.classList.toggle("aw-en-col", fijo);
    if (fijo) {
      col.appendChild(panel);
      panel.removeAttribute("role");
      panel.removeAttribute("aria-modal");
    } else {
      raiz.appendChild(panel);
      panel.setAttribute("role", "dialog");
      panel.setAttribute("aria-modal", "false");
    }
  }
  ancho.addEventListener("change", modo);
  modo();

  boton.addEventListener("click", abrir);
  panel.querySelector(".aw-cerrar").addEventListener("click", cerrar);
  fondo.addEventListener("click", cerrar);
  addEventListener("keydown", e => {
    if (e.key === "Escape" && raiz.classList.contains("aw-abierto")) cerrar();
  });

  window.FrancescaWidget = {abrir, cerrar, preguntar: t => { abrir(); preguntar(t, interpretar(t)); }};
  };

  document.body ? iniciar() : addEventListener("DOMContentLoaded", iniciar);
})();
