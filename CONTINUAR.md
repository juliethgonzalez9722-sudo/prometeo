# Plataforma Prometeo: documento para continuar el proyecto

Última actualización: 16 de diciembre de 2026, noche. El proyecto está en git y en GitHub: https://github.com/juliethgonzalez9722-sudo/prometeo (rama `main`).
**Primer paso al retomar:** léelo completo, luego `presentacion/REVISION.md`, y abre `presentacion/index.html` con un servidor local (ver "Cómo verlo").

---

## 1. Qué es y para quién

- **Cliente interno:** Grupo Empresarial Prometeo (Colombia).
- **Entregable:** un prototipo visual interactivo (HTML, CSS y JS puros, sin compilación) de la **nueva Plataforma Prometeo**, que reúne todas las empresas del grupo en una sola plataforma con una IA integrada.
- **Uso:** presentarlo en proyector 16:9, con internet, ante **los altos ejecutivos del mayor cliente del grupo**, que tiene sedes en todo el país.
- **Objetivo:** generar interés por las innovaciones en desarrollo para luego vender ("vender la idea").
- **Mensajes clave:**
  - IA.
  - Reportes.
  - Capacitaciones gratuitas.
  - Todo el grupo en una sola plataforma.
  - **Seguridad de la información y de la IA**, el mensaje central.
- **Idioma:** español de Colombia, con trato de "usted".
- **Antecedente:** el prototipo anterior del usuario estaba en https://drill-left-69151652.figma.site (Figma Make). Era solo una maqueta: el ingreso no validaba nada, no tenía escenas internas y el bot daba respuestas fijas. Se rehízo desde cero.

## 2. Decisiones del usuario (no cambiar sin preguntar)

| Tema | Decisión |
|---|---|
| Paleta | `#ffffff #fffeea #c0923e #caac70 #cd952d #fce1aa #fffddc #94622f`, más `#2b1d0e` para el texto (lo agregó Claude porque el proyector lava los tonos claros) |
| Nombre de la IA | **Francesca** (desde el 17 de diciembre de 2026; antes se llamaba Áurea). "Dr. Miguel" se descartó porque podía causar malestar. El nombre se cambia en `js/datos.js` (`ia`) y en `index.html` (`AI_NAME`) |
| Datos | Ficticios pero creíbles. Cliente: **Industrias Cordillera S.A.S.**, 3.860 trabajadores, 14 sedes. Usuaria: Laura Restrepo, Gerente Nacional de Talento Humano. Todo vive en `js/datos.js` |
| Normas | La Resolución 2346 de 2007 fue **derogada por la Resolución 1843 de 2025**: usar siempre la 1843. Ley 1581 de 2012 y Decreto 1377 de 2013 (compilado en el Decreto 1074 de 2015) para datos personales |
| Seguridad | **Todo "Disponible"**: nube, cifrado, verificación en dos pasos, política de tratamiento de datos, permisos por rol y sede, registro de auditoría, clientes separados, respaldos, cierre automático de sesión, reserva de la historia clínica (Res. 1843/2025) e IA responsable |
| Francesca | **Disponible** |
| En desarrollo | Informes, Panel o Dashboard unificado, Facturación (esta última la puso Claude; falta que el usuario la confirme) |
| Empresas del grupo | AHDO, Ocupasalud, Cuality, CM Radiólogos & Asociados, Prevent Group, Transfors Web, Agencia de Seguros Prometeo (el logo dice eso, **no** usar la marca Seguros Bolívar), AutoAprender. **Conecta** es una innovación que ya existe y se muestra como "Nuevo" |
| Ocupasalud | IPS de salud ocupacional con atención especializada en SST, y CRC acreditado ante ONAC |
| AHDO | Más de 6.000 cursos gratuitos; certificados pagos en dos modalidades: un catálogo con respaldo ante el Ministerio del Trabajo y otros certificados. Se usan los **27 cursos reales** de www.ahdollc.com (en `datos.js` → `ahdo.cursos`), sin precios y **sin marcar ningún curso como válido ante MinTrabajo** (no se sabe cuáles lo son) |
| Cuality | Sistemas de gestión de calidad |
| Facturación | Generador y administrador de facturación electrónica y seguimiento |
| Informes | Por empresa. Ocupasalud: condiciones de salud general o por servicio, cardiovascular, matriz sociodemográfica. Cuality: matriz de peligros y riesgos, manuales de funciones. AHDO: avance de los cursos asignados |
| Menú (v2) | A la **izquierda**. Vista dividida en **tres partes: menú, contenido y Francesca**. Orden: Dashboard; Ocupasalud, Cuality (Sistemas de gestión de calidad), Capacitaciones (AHDO), Conecta, Facturación; Informes, Francesca; Seguridad, Hoja de ruta |
| Ingreso (v2) | Al usuario **no le gustó** la composición de tarjetas en órbita. Pidió los logos abajo, **pequeños, a color y centrados**, y **quitar la frase "Próximamente"** |
| Dashboard (v2) | "Panel ejecutivo" pasa a llamarse **Dashboard**, con **mucho menos texto** |
| Empresas (v2) | Cada empresa debe ser **más representativa**, con su color de marca y su pieza protagonista |
| Dashboard (rediseño) | **Sin mapa** (al usuario no le gustó). Cuatro anillos por empresa, las 3 sedes que requieren atención y una franja de facturado y trabajadores |
| Capacitaciones (rediseño) | La protagonista es el **avance del equipo del cliente**, no el catálogo. Sin buscador ni cuadrícula de cursos |
| Cuality (rediseño) | **Medidor central** del cumplimiento y tres anillos. Sin el mosaico de 14 sedes |
| Texto en pantalla | El usuario pide **poco texto** en todas las vistas: cifras grandes, frases de 1 a 5 palabras, sin subtítulos explicativos |
| Presentación de diapositivas | **Hecha** (confirmado por el usuario) |

## 3. Archivos

```
D:\Claude\prometeo\          ← repositorio git, rama main → github.com/juliethgonzalez9722-sudo/prometeo
├── CONTINUAR.md          ← este documento
├── README.md, LICENSE    ← portada del repositorio en GitHub
├── .gitignore            ← excluye .claude\
├── .claude\launch.json   ← servidor local para el navegador de Claude (no se versiona)
├── Recursos\             ← logos ORIGINALES del usuario (no tocar)
└── presentacion\         ← el prototipo
    ├── REVISION.md       ← reglas de diseño obligatorias y diseño actual de cada escena (LEER)
    ├── index.html        ← ingreso: usuario, verificación en dos pasos y bienvenida → escenas/panel.html
    ├── css\base.css      ← paleta, tipografías (Barlow Condensed + Figtree), estructura .app/.menu/.contenido/.francesca-col, colores por empresa
    ├── js\datos.js       ← TODOS los datos ficticios (window.PROMETEO) y el estado de cada módulo
    ├── js\escenas.js     ← menú lateral y navegación con las flechas del teclado
    ├── js\francesca-widget.js← Francesca: columna fija a la derecha (≥1280 px) o botón flotante; "En esta pantalla" con cifra + frase por escena
    ├── logos\*.webp      ← logos sin fondo y recortados
    └── escenas\
        ├── panel.html        (Dashboard: anillos por empresa, sin mapa)
        ├── ocupasalud.html, cuality.html, ahdo.html, conecta.html, facturacion.html, empresas.css
        ├── informes.html, francesca.html
        └── seguridad.html, cierre.html (Hoja de ruta)
```

Estructura obligatoria de cada escena interna (detalle en `REVISION.md`):

```html
<body data-escena="ID">
<div class="app">
  <nav class="menu" id="menu"></nav>
  <main class="contenido"> ... </main>
  <aside class="francesca-col" id="francesca-col"></aside>
</div>
<script src="../js/datos.js"></script> <!-- script de la escena --> 
<script src="../js/escenas.js"></script>
<script src="../js/francesca-widget.js"></script>
</body>
```

Colores por empresa (en `base.css`):
- Ocupasalud `--oc:#1565b0` / `--oc2:#43a8a8`
- AHDO `--ah:#5b35c9` / `--ah2:#0a7fb5`
- Cuality `--cu:#1b75bc` / `--cu2:#5d6670`
- Conecta `--co:#2a1740` / `--co2:#cd952d`
- Facturación `--fa:#94622f` / `--fa2:#cd952d`

## 4. Estado actual

**Versión 2: terminada.** Las 11 pantallas (ingreso y 10 escenas internas) usan la estructura menú | contenido | Francesca. Todas caben sin desplazamiento a 1600×900 y 1920×1080, no se desbordan a 375 px, no tienen textos de menos de 15 px y no muestran errores de consola.

**Diseño actual por escena** (detalle en `presentacion/REVISION.md`):

| Escena | Pieza protagonista |
|---|---|
| Ingreso | Logo con luz, título, frase de una línea, 4 empresas y logos del grupo en una fila; formulario con tres sellos (cifrado, doble verificación, Ley 1581) |
| Dashboard | Cuatro anillos por empresa (Ocupasalud, Cuality, AHDO, Conecta) que enlazan a cada escena; 3 sedes que requieren atención; franja de facturado y trabajadores |
| Ocupasalud | Banda azul, 3 cifras, recorrido del examen en 4 pasos, dona de aptitud, barras SVE y "Su empresa ve / Reservada" |
| Cuality | Medidor semicircular del 91 %, tres anillos (auditorías, matrices, manuales) y aviso de matrices pendientes |
| Capacitaciones | Anillo del 72 % completado, avance de las 14 sedes en barras, 3 cursos más tomados y doble certificación en dos cifras |
| Conecta | Teléfono con la conversación de WhatsApp y encuesta de clima en vivo |
| Facturación | Factura electrónica de ejemplo y estado de cartera |
| Informes | Selector de empresa e informe, con vista previa ya generada |
| Francesca | Conversación de demostración paso a paso; reglas de protección en la columna derecha |
| Seguridad | Seis capas de protección, IA responsable y registro de auditoría |
| Hoja de ruta | Tres columnas: Disponible, En desarrollo, Próximamente |

**Versión 1:** está en el artefacto privado de la cuenta original, https://claude.ai/artifact/B9XVkFV67FLeaM81XohVdf. Desde otra cuenta no se puede actualizar; hay que crear uno nuevo.

### Bitácora

| Hora | Avance |
|---|---|
| 21:55 | Revisión de los archivos: ya usan la estructura nueva `index.html`, `francesca.html`, `cierre.html`, `cuality.html`, `ocupasalud.html`, `panel.html` y `seguridad.html` (algunos pueden estar a medio trabajar). Faltan `ahdo.html`, `conecta.html` e `informes.html`. `facturacion.html` todavía no existe. Ninguna sesión ha reportado que haya terminado. |
| 16 dic, noche | **v2 completa**: las 11 escenas usan menú lateral + contenido + Francesca, existe `facturacion.html`, nada desborda a 1600×900 ni 1920×1080, sin errores de consola. |
| 16 dic, noche | **Barrido visual (menos texto):** ingreso (frase corta, logos en una fila, sellos de confianza solo con título, bienvenida "14 sedes · 3.860 trabajadores · una sola vista", botón "Entrar al Dashboard"); columna de Francesca en todas las escenas (hallazgos como cifra grande + frase corta, 2 preguntas sugeridas); Dashboard sin la gráfica mensual (repetía Ocupasalud), detalle de sede más grande; Ocupasalud, Cuality, AHDO, Conecta y Facturación con títulos más cortos, sin kickers, sin "corte al…" repetido; Cuality con ícono en lugar de "Matriz al día" ×12; AHDO con selector de categoría en vez de 8 pastillas y certificados como dos cifras. Palabras en pantalla: −20 a −38 % por escena. |
| 16 dic, noche | **Rediseño de 3 módulos** (pedido del usuario: "muy feos, mucha información"): Dashboard **sin mapa**, con 4 anillos por empresa (enlazan a cada escena), 3 sedes que requieren atención y una franja de facturado y trabajadores. Capacitaciones: "Avance de su equipo", con anillo del 72 %, barras de avance de las 14 sedes, los 3 cursos más tomados y la doble certificación; sin buscador ni catálogo. Cuality: medidor semicircular del 91 %, 3 anillos (auditorías, matrices, manuales) y aviso de matrices pendientes; sin mosaico de sedes. Verificado a 1600×900, 1920×1080 y 375 px. |

## 5. Cómo verlo

```powershell
& "$env:LOCALAPPDATA\Programs\Python\Python313\python.exe" -m http.server 8770 --bind 127.0.0.1 --directory "D:\Claude\prometeo\presentacion"
```

Luego abre http://127.0.0.1:8770/. Abrir el archivo con doble clic no basta: los scripts locales necesitan un servidor.

- **Recorrido de demostración:** "Usar cuenta de demostración" → Continuar → "Recibir código de demostración" → Entrar al Dashboard.
- **Navegación:** las flechas ← → del teclado pasan de una escena a otra.

En el navegador integrado de Claude Code se abre con la configuración "prometeo" de `.claude/launch.json`. Si el panel del navegador está oculto, las animaciones no corren y las capturas salen a medias.

Herramientas que ya están instaladas en el equipo: Node.js 26, Git, Python 3.13 (con Pillow) y las skills `find-skills`, `ui-ux-pro-max`, `frontend-design` e `impeccable` (no ejecutar el programa `impeccable.cmd`).

## 6. Pendientes

1. **Publicar un artefacto nuevo** con la v2 desde la cuenta actual.
2. **Preguntas abiertas al usuario:**
   - ¿Facturación está "Disponible" o "En desarrollo"? (hoy: En desarrollo)
   - ¿Informes y el Dashboard unificado ya funcionan? Si es así, pasarlos a "Disponible" en `datos.js` → `estado`.
   - ¿Qué cursos de AHDO son válidos ante el Ministerio del Trabajo?
   - ¿Es correcta la cifra "más de 6.000 cursos"? El sitio público muestra 27 cursos, y con precio.
   - La portada de www.ahdollc.com mostraba "+0 colaboradores formados" y "0 % tasa de certificación"; conviene revisarla antes de que el cliente la visite.
   - **Cifra inconsistente:** el promedio ponderado de exámenes vigentes deja unas 320 personas sin examen vigente, pero `datos.js` dice 74 vencidos. Ajustar `ocupasalud.vencidos` y `porVencer30dias`, o las cifras `emo` por sede.
3. **Detalle menor:** en Conecta, el chat del teléfono abre vacío y se llena a los 2 segundos.

Hecho: v2 completa, barrido visual de todas las pantallas, rediseño de Dashboard, Capacitaciones y Cuality, y presentación de 5 diapositivas (la hizo el usuario).

## 7. Reglas de diseño que se aplicaron

- Íconos SVG en línea, nunca emojis.
- Sin etiquetas en mayúsculas sostenidas, sin numeración decorativa 01/02/03, sin palabras de otro color en los títulos.
- Una sola animación protagonista por escena; respetar `prefers-reduced-motion`.
- Las cifras se leen siempre de `window.PROMETEO`.
- "Datos de ejemplo" aparece una vez por escena (clase `.ejemplo`). Para "En desarrollo" se usa `.chip.dev`.
- Nunca afirmar certificaciones, precios, fechas o testimonios que el usuario no haya dado.
- Poco texto: cifras grandes y frases de 1 a 5 palabras; sin subtítulos explicativos ni "corte al…" repetido.
- Sin franjas de color a un costado de las tarjetas.
- Verificar siempre en 1600×900, 1920×1080 y 375 px, sin errores de consola.
