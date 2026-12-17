# Plataforma Prometeo — prototipo

Prototipo visual e interactivo (HTML, CSS y JS puros, sin compilación) de la nueva Plataforma Prometeo: todas las empresas del Grupo Empresarial Prometeo en una sola plataforma, con la inteligencia artificial **Francesca** integrada. Está pensado para presentarse en un proyector 16:9.

Todos los datos son **ficticios** (cliente de ejemplo: Industrias Cordillera S.A.S.).

## Cómo verlo

Los scripts necesitan un servidor local:

```powershell
python -m http.server 8770 --directory presentacion
```

Abra http://127.0.0.1:8770/ y siga el recorrido: "Usar cuenta de demostración" → Continuar → "Recibir código de demostración" → Entrar al Dashboard. Las flechas ← → del teclado pasan de una pantalla a otra.

## Estructura

- `presentacion/index.html`: ingreso con verificación en dos pasos.
- `presentacion/escenas/`: Dashboard, Ocupasalud, Cuality, Capacitaciones (AHDO), Conecta, Facturación, Informes, Francesca, Seguridad y Hoja de ruta.
- `presentacion/js/datos.js`: todas las cifras de ejemplo.
- `Recursos/`: logos originales.

## Documentación

- [CONTINUAR.md](CONTINUAR.md): decisiones, estado y pendientes del proyecto.
- [presentacion/REVISION.md](presentacion/REVISION.md): reglas de diseño y diseño vigente de cada pantalla.
