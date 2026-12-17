# Revisión crítica de la versión 1 y reglas para la versión 2

> **Estado (16 de diciembre de 2026):** la v2 está terminada. Las reglas de abajo siguen siendo obligatorias. Al final de este documento está el diseño vigente de cada escena, que reemplaza las indicaciones "Por escena" de la v1.

Pantalla objetivo: proyector, 1920×1080 y 1600×900. Público: altos ejecutivos, a 4–6 metros de la pantalla.

## Problemas generales (aplican a todas las escenas)

1. **Demasiado texto pequeño.** Hay mucho texto de 13–14 px que nadie lee desde el fondo de una sala. Regla nueva: nada por debajo de 15 px; texto de apoyo de 16–18 px; cifras grandes.
2. **Todo es la misma tarjeta crema con borde dorado.** Las cuatro empresas se ven idénticas, cambiando solo el logo. La identidad de cada empresa se perdió.
3. **Parecía un sitio web, no una plataforma.** La barra superior con 9 pestañas no comunica "software empresarial". Se cambia por la estructura de tres columnas.
4. **Pantallas vacías al cargar.** Francesca e Informes abren con un estado vacío enorme ("Pulse Siguiente pregunta…", "Elija la empresa…"). En una reunión, cada pantalla debe abrir ya mostrando valor.
5. **Repeticiones.** La franja oscura "Francesca en X" al pie de cada empresa repite lo que ahora hará la columna de Francesca. Se elimina.
6. **Frases explicativas que sobran.** Subtítulos de dos líneas, notas al pie y leyendas largas. Se dejan una frase corta por bloque, o ninguna.

## Por escena

- **Ingreso:** las tarjetas blancas en órbita parecen un kit genérico. El anillo y las chispas casi no se ven, y la franja "Próximamente" con logos en gris se ve apagada. El usuario pidió: cambiar el diseño, poner los logos del grupo pequeños, a color y centrados abajo, y quitar "Próximamente".
- **Panel ejecutivo → Dashboard:** demasiados textos (saludo, resumen, leyenda, tres alertas en párrafo, subtítulos). El mapa es bueno, pero compite con todo lo demás. Debe quedar: 4 indicadores grandes, el mapa, y alertas de una línea.
- **Francesca:** la conversación es buena, pero abre vacía. Debe abrir con la primera pregunta ya respondida. El panel de cinco reglas de protección tiene mucho texto: un ícono y 3–5 palabras por regla.
- **Informes:** abre con la vista previa vacía. Debe abrir con un informe ya generado y poder generar otro.
- **Ocupasalud, AHDO, Cuality, Conecta:** la misma plantilla las vuelve intercambiables. Cada una necesita su color de marca, su pieza protagonista grande y menos cifras secundarias.
- **Seguridad:** el diagrama de capas es buena idea, pero tiene etiquetas pequeñas y textos largos. Debe leerse en 5 segundos: capas grandes con ícono y nombre corto, y el detalle solo al hacer clic.
- **Hoja de ruta:** correcta, pero plana; los logos se ven diminutos. Se pueden hacer tres columnas con logos más grandes y menos descripción.

## Estructura nueva (obligatoria en todas las escenas internas)

```html
<body data-escena="ID">
<div class="app">
  <nav class="menu" id="menu"></nav>          <!-- lo llena js/escenas.js -->
  <main class="contenido"> ...escena... </main>
  <aside class="francesca-col" id="francesca-col"></aside>  <!-- lo llena js/francesca-widget.js -->
</div>
<script src="../js/datos.js"></script> ... script de la escena ...
<script src="../js/escenas.js"></script>
<script src="../js/francesca-widget.js"></script>
</body>
```

- Anchos: menú 248 px y Francesca 360 px. El contenido queda en unos 990 px a 1600×900 y unos 1310 px a 1920×1080. **Diseñar el contenido para unos 990 px de ancho y unos 900 px de alto, sin desplazamiento vertical a 1600×900.**
- Por debajo de 1280 px, la columna de Francesca se oculta y Francesca vuelve a ser un botón flotante. Por debajo de 860 px, el menú pasa a una barra superior desplazable.

## Color propio de cada empresa (variables en `css/base.css`)

| Empresa | Primario | Secundario |
|---|---|---|
| Ocupasalud | `--oc:#1565b0` | `--oc2:#43a8a8` |
| AHDO (Capacitaciones) | `--ah:#5b35c9` | `--ah2:#0a7fb5` |
| Cuality (Sistemas de gestión de calidad) | `--cu:#1b75bc` | `--cu2:#5d6670` |
| Conecta | `--co:#2a1740` | `--co2:#cd952d` |
| Facturación | `--fa:#94622f` | `--fa2:#cd952d` |

El marco de la plataforma (menú, fondo y Francesca) sigue siendo dorado y crema de Prometeo. Dentro del contenido, cada empresa usa su color en el encabezado, en las cifras y en la pieza protagonista.


## Diseño vigente por escena (después del barrido y del rediseño)

Regla transversal nueva: **poco texto**. Cifras grandes, frases de 1 a 5 palabras, sin etiquetas pequeñas sobre los títulos, sin subtítulos explicativos y sin franjas de color a un costado de las tarjetas.

- **Ingreso:** frase de una línea bajo el título; los 8 logos del grupo en una sola fila; los sellos del formulario solo con ícono y título; la bienvenida dice "14 sedes · 3.860 trabajadores · una sola vista" y lleva a "Entrar al Dashboard".
- **Columna de Francesca (todas las escenas):** "En esta pantalla" con 1 o 2 hallazgos como cifra grande + frase corta (definidos en `VEO`, dentro de `js/francesca-widget.js`) y 2 preguntas sugeridas.
- **Dashboard:** sin mapa. Cuatro anillos por empresa con su color, que enlazan a cada escena; "Requieren atención" con las 3 sedes de peor suma emo+cap+cal (metas: 85 % en exámenes y calidad, 70 % en formación); franja final de facturado y trabajadores.
- **Ocupasalud:** banda azul, 3 cifras, recorrido en 4 pasos sin subtítulos, dona de aptitud, barras SVE y la franja "Su empresa ve / Reservada".
- **Cuality:** banda horizontal, medidor semicircular del cumplimiento, tres anillos (auditorías, matrices de peligros, manuales de funciones) y aviso de una línea con las sedes de matriz pendiente.
- **Capacitaciones (AHDO):** anillo del % completado con inscripciones y horas; avance de las 14 sedes en barras (las que están bajo el 70 % en rojo); los 3 cursos más tomados y la doble certificación en dos cifras. Sin buscador ni catálogo.
- **Conecta, Facturación, Informes, Francesca, Seguridad y Hoja de ruta:** misma estructura de la v2, con títulos y subtítulos acortados.
