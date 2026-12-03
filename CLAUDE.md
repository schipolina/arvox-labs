# Arvox Labs — instrucciones para Claude Code

Carpeta central de **Arvox Labs**, la empresa de software de Santiago y su hermano Luciano (Tucumán). Acá se trabaja todo lo que no es código de una app: la página web, la marca, el contenido de redes y la planificación. Respondé en español. Los comandos, para PowerShell (Windows 11).

## Proyectos

| Proyecto | Carpeta | Qué es |
| --- | --- | --- |
| **Arvox Turnos** | `C:\Users\santi\Documents\app-turnos` | Turnos online para profesionales y consultorios: los clientes reservan solos desde un link y la profesional confirma por WhatsApp. En `turnos.arvoxlabs.com.ar`. Prueba piloto con una nutricionista (desde el 20/11/2026). Un solo desarrollador (Santiago). |
| **Arvox Gym** | `C:\Users\santi\Documents\gym-system-managment` | Gestión de gimnasios: reservas por turno, planes y clases, caja diaria, planificaciones, rachas y ranking. En uso en BMC Centro de Entrenamiento desde el 11/11/2026 (`app.bmcentrenamiento.com.ar`, marca de BMC). Dos desarrolladores (Santiago y su hermano): cambios por rama y pull request, nunca directo en `main`. |
| **Página de Arvox Labs** | `C:\Users\santi\Documents\arvoxlabs-web` | Sitio estático en `arvoxlabs.com.ar` (Cloudflare Workers; se publica con cada push a `main`). Manual de marca en `arvoxlabs.com.ar/marca` (`marca/index.html`). |

Cada app tiene su propio `CLAUDE.md` con sus reglas: leelo antes de tocar algo de esa app. Desde esta carpeta, las apps se leen; el código de una app se cambia trabajando en su propia carpeta.

## Lo que hay acá

- `novedades.md`: **la memoria compartida**. Lo que cambia en cada producto, contado como lo ve el usuario, y qué hay que actualizar por eso (página, guías, manuales, contenido). Lo completan las sesiones de cada app; se revisa con `/revisar-novedades`.
- `logos/`: logos oficiales de Arvox Labs (SVG; positivo, negativo y con fondo transparente). Las copias recortadas al dibujo, en `arvoxlabs-web/img/`.
- `instagram/`: posts de Instagram de Arvox Labs, uno por carpeta (`NN-tema/`), cada uno con su `post.html` (plantilla que se renderiza a PNG), las imágenes y `texto.md` (texto del post, hashtags, texto alternativo). `instagram/planificacion.md`: el plan de contenido (pendiente de armar).

- `ventas/`: lo que se usa para vender. `guia-comunicacion-arvox-gym.md` (mensajes, videos, presentación, precio y preguntas frecuentes de Arvox Gym), `demo-arvox-gym.md`, la presentación general (`arvox-gym/`) y la de CEF (`cef/`). `arvox-turnos/`: el PDF de venta de Arvox Turnos (`Arvox-Turnos.pdf`, desde `arvox-turnos-ventas.html` con `python render.py`; con el manual de marca de Arvox Labs y el azul de Turnos hasta que Turnos tenga su manual; actualizarlo si cambian la app, los planes o el precio). `agencias/`: venta a través de agencias a comisión (reunión con Ángeles del 02/12/2026, kits para agencias de Arvox Gym (con su PDF) y de Arvox Turnos, exportado de la presentación general). **Se mantienen al día siempre**: cuando cambia la app, el precio o una decisión de negocio, se actualizan la guía, la presentación y la demo (la tabla «Mantenimiento» de la guía dice qué tocar). Lo mismo con la página de Arvox Gym cuando exista.

- `ideas/`: productos posibles, todavía sin código. `idea_hospedajes.md`: reservas para complejos de cabañas y alquileres temporarios (03/12/2026: producto aparte, para más adelante; primero validar con 3 a 5 complejos).

## Marca

Código compartido entre las apps: **`arvox_mercadopago`** (cobros con Mercado Pago), hoy en `app-turnos/backend/arvox_mercadopago/` con su `README.md`. Para Arvox Gym (Mercado Pago prometido a CEF) se suma con un handler propio («plan comprado») en vez de programarlo de cero; cuando lo use la segunda app, pasa a su propio repositorio.

Manual de marca: `arvoxlabs-web/marca/index.html`. En corto: monocromática, carbón `#363636`, gris «LABS» `#616161`, niebla `#F2F2F2` (negativo: niebla y `#A7A7A7` sobre carbón); tipografía Archivo; el color lo ponen los productos (Arvox Turnos `#2A40C9`, Arvox Gym `#111111`). Productos: «Arvox» + una palabra que diga qué hace. Tono: voseo, frases cortas, sin tecnicismos; prometer solo lo que el producto hace hoy.

Arvox Turnos tiene su propia marca provisoria (punto azul): manual en `app-turnos/presentacion/manual-marca.html`. Pendiente (01/12/2026): pasa al manual de marca de Arvox Labs, con un logo de Arvox Turnos levemente distinto, en preparación. Arvox Gym, dentro de BMC, usa la marca de BMC.

## Contenido

- Instagram de Arvox Labs: imágenes de 1080 × 1350 (feed, 4:5). Post 01 (presentación) listo el 30/11/2026.
- Contenido compartido con BMC y Arvox Gym: como **Colaboración** de Instagram (el post aparece en los dos perfiles). Todo lo que nombre o muestre a BMC o a sus alumnos se publica con el visto bueno de BMC; nunca datos de alumnos.
- Nada sobre un cliente (nombre, logo, frase) sin su permiso.

## Reglas

- Lo que se publica afuera (push a GitHub, posts, cambios en la web) lo hace Santiago, salvo que pida otra cosa. Claude prepara y commitea.
- Antes de cambiar la página o un manual por una novedad, se le muestra a Santiago qué cambia (con capturas si es visual).
- Secretos nunca en esta carpeta ni en el chat.
