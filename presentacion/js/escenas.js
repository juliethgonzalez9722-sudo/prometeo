/* Menú lateral común de la plataforma. No editar desde una escena.
   La escena debe tener <nav class="menu" id="menu"></nav> dentro de <div class="app"> (ver REVISION.md).
   Flechas del teclado: escena anterior y siguiente. */
{
  const I = {
    tablero:'<rect x="3.5" y="3.5" width="7" height="9" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="5" rx="1.5"/><rect x="13.5" y="11.5" width="7" height="9" rx="1.5"/><rect x="3.5" y="15.5" width="7" height="5" rx="1.5"/>',
    salud:'<path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2Z"/><path d="M7.5 12.5h2.5l1.3-2.5 2 4.5 1.4-2h1.8"/>',
    calidad:'<circle cx="12" cy="12" r="8.5"/><path d="m8.2 12.2 2.6 2.6 5-5.3"/>',
    curso:'<path d="M2.8 9 12 4.5 21.2 9 12 13.5 2.8 9Z"/><path d="M6.5 11v4.6c0 1.4 2.5 3 5.5 3s5.5-1.6 5.5-3V11M21.2 9v5"/>',
    conecta:'<path d="M5 6h14M5 6l7 12M19 6l-7 12"/><circle cx="5" cy="6" r="2.4"/><circle cx="19" cy="6" r="2.4"/><circle cx="12" cy="18" r="2.6"/>',
    factura:'<path d="M6 2.8h12v18.4l-3-1.8-3 1.8-3-1.8-3 1.8z"/><path d="M9 8h6M9 11.5h6M9 15h3.5"/>',
    informe:'<path d="M4 20.5h16"/><rect x="5.5" y="11" width="3" height="7" rx=".8"/><rect x="10.5" y="6.5" width="3" height="11.5" rx=".8"/><rect x="15.5" y="9" width="3" height="9" rx=".8"/>',
    ia:'<path d="M12 3c.5 4.3 2.7 6.5 7 7-4.3.5-6.5 2.7-7 7-.5-4.3-2.7-6.5-7-7 4.3-.5 6.5-2.7 7-7Z"/><path d="M18.5 15.5c.2 1.6 1 2.4 2.5 2.5-1.5.2-2.3 1-2.5 2.5-.2-1.5-1-2.3-2.5-2.5 1.5-.1 2.3-.9 2.5-2.5Z"/>',
    escudo:'<path d="M12 2.8 19.5 6v5.5c0 4.6-3.1 8.4-7.5 9.7-4.4-1.3-7.5-5.1-7.5-9.7V6L12 2.8Z"/><path d="m8.8 12 2.2 2.2 4.2-4.4"/>',
    ruta:'<circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="6" r="2.2"/><path d="M8.2 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.8"/>',
    salir:'<path d="M14 4.5h4.5v15H14M10 8l-4 4 4 4M6 12h9"/>'
  };
  const icon = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k]}</svg>`;

  /* [id, texto, archivo, ícono, color de acento, grupo] */
  const ESCENAS = [
    ["panel",      "Dashboard",        "panel.html",      "tablero", "var(--c5)", "Inicio"],
    ["ocupasalud", "Ocupasalud",       "ocupasalud.html", "salud",   "var(--oc)", "Empresas"],
    ["cuality",    "Cuality",          "cuality.html",    "calidad", "var(--cu)", "Empresas", "Sistemas de gestión de calidad"],
    ["ahdo",       "Capacitaciones",   "ahdo.html",       "curso",   "var(--ah)", "Empresas", "AHDO"],
    ["conecta",    "Conecta",          "conecta.html",    "conecta", "var(--co2)","Empresas", "Nuevo"],
    ["facturacion","Facturación",      "facturacion.html","factura", "var(--fa)", "Empresas"],
    ["informes",   "Informes",         "informes.html",   "informe", "var(--c5)", "Herramientas"],
    ["francesca",      "Francesca",            "francesca.html",      "ia",      "var(--c5)", "Herramientas", "IA"],
    ["seguridad",  "Seguridad",        "seguridad.html",  "escudo",  "var(--c5)", "Confianza"],
    ["cierre",     "Hoja de ruta",     "cierre.html",     "ruta",    "var(--c5)", "Confianza"]
  ];
  const actual = document.body.dataset.escena;
  const i = ESCENAS.findIndex(e => e[0] === actual);
  const prev = ESCENAS[i - 1], next = ESCENAS[i + 1];
  const P = window.PROMETEO || {};
  const usuaria = P.cliente?.usuaria || "Laura Restrepo";
  const empresa = P.cliente?.nombre || "";

  let grupo = "", html = "";
  for (const [id, t, h, ic, col, g, sub] of ESCENAS) {
    if (g !== grupo) { html += `<p class="menu-grupo">${g}</p>`; grupo = g; }
    html += `<a href="${h}" style="--acento:${col}"${id === actual ? ' aria-current="page"' : ""}>${icon(ic)}<span>${t}${sub ? `<small>${sub}</small>` : ""}</span></a>`;
  }
  const iniciales = usuaria.split(" ").map(s => s[0]).slice(0, 2).join("");

  let menu = document.getElementById("menu");
  if (!menu) { menu = document.createElement("nav"); menu.className = "menu"; menu.id = "menu"; document.body.prepend(menu); }
  menu.setAttribute("aria-label", "Menú principal");
  menu.innerHTML =
    `<a class="menu-marca" href="panel.html"><img src="../logos/prometeo.webp" alt=""><span>PROMETEO<small>Plataforma empresarial</small></span></a>
     <div class="menu-items">${html}</div>
     <div class="menu-pie">
       <div class="menu-user"><b>${iniciales}</b><span>${usuaria}<small>${empresa}</small></span></div>
       <a class="menu-salir" href="../index.html">${icon("salir")}<span>Cerrar sesión</span></a>
     </div>`;
  menu.querySelector('[aria-current]')?.scrollIntoView({block: "nearest", inline: "center"});

  addEventListener("keydown", e => {
    if (e.target.closest("input,textarea,select,[contenteditable]")) return;
    if (e.key === "ArrowRight" && next) location.href = next[2];
    if (e.key === "ArrowLeft" && prev) location.href = prev[2];
  });
}
