# Novedades de Arvox Labs

La memoria compartida entre los proyectos. Cada vez que una app suma o cambia algo que ve el usuario, la sesión que lo hizo agrega una entrada **arriba de todo** en «Pendientes de revisar». `/revisar-novedades` (desde `Documents\arvox-labs`) las lee, propone qué actualizar y, con el visto bueno de Santiago, las pasa a «Revisadas».

## Cómo se escribe una entrada

```markdown
### DD/MM/AAAA · Producto · Título corto
- **Qué cambió (como lo ve el usuario):** una o dos oraciones, sin tecnicismos.
- **Para contenido:** idea de post o historia, o «no».
- **Actualizar:** página de Arvox Labs / guía / manual / presentación / nada.
- **Referencia:** commit o pull request.
```

Solo lo que nota el usuario (una funcionalidad, un cambio de pantalla, una regla nueva). No van arreglos internos, pruebas ni refactors.

## Última revisión

- Fecha: 02/12/2026
- Arvox Turnos (`app-turnos`, rama `main`): hasta `40c87e0`
- Arvox Gym (`gym-system-managment`, rama `main`): hasta `c1d6c93`
- Página (`arvoxlabs-web`, rama `main`): hasta `8753463`

## Pendientes de revisar

## Revisadas

### 02/12/2026 · Arvox Gym · Versión 1.0: BMC la usa con todos sus alumnos
- **Qué cambió (como lo ve el usuario):** desde el 23/11/2026 todos los alumnos de BMC reservan sus turnos por la app y ya no por la forma anterior. El 1/12/2026 se cerró la versión 1.0, después de tres semanas de piloto: reservas, planes y clases, caja, planificaciones, ranking y rachas, todo en uso diario.
- **Para contenido:** sí. «Un gimnasio entero ya funciona con Arvox Gym», con el visto bueno de BMC, como la historia 02. También sirve para la presentación a CEF.
- **Actualizar:** página de Arvox Labs (que Arvox Gym está en uso en un gimnasio, si todavía no lo dice) y presentación de CEF (la diapositiva «En uso todos los días en BMC» ya lo dice).
- **Referencia:** tag `v1.0.0` y PR #42 (`af9c12f`)
- **Revisado el 02/12/2026:** página de Arvox Labs (`8753463`: etiqueta «Ya lo usa todos los días un gimnasio de Tucumán», sin nombrar a BMC); la historia y el carrusel en Colaboración con BMC ya están publicados, y BMC dio el visto bueno para usar su nombre (anotado en `instagram/planificacion.md`).

### 02/12/2026 · Arvox Gym · «Mi entrenamiento» en el iPhone
- **Qué cambió (como lo ve el usuario):** con rutinas completadas, la página ya no se ensancha ni deja la barra de abajo fuera de la pantalla en el iPhone.
- **Para contenido:** no (es un arreglo).
- **Actualizar:** nada.
- **Referencia:** `c64e5b9`

### 02/12/2026 · Arvox Turnos · Seña con Mercado Pago
- **Qué cambió (como lo ve el usuario):** la profesional puede conectar su cuenta de Mercado Pago (Configuración → Seña) y sus clientes pagan la seña desde el link del turno; el turno se confirma solo y la plata entra directo en su cuenta. Se habilita negocio por negocio desde el panel de administración; probada en producción con un pago real. La guía explica dónde elige la profesional el plazo en que le llega la plata.
- **Para contenido:** sí, cuando haya un negocio real usándola: «Tus clientes pagan la seña y el turno se confirma solo».
- **Actualizar:** página de Arvox Labs y presentación de Arvox Turnos (sumar el cobro de señas con Mercado Pago); la guía ya está actualizada.
- **Referencia:** `c04ae8c` … `43024eb`
- **Revisado el 02/12/2026:** página de Arvox Labs (`7bfdacd`: seña también con Mercado Pago y resumen del mes), presentación de Arvox Turnos (`40c87e0`, publicada de nuevo) e ideas en `instagram/planificacion.md`; la guía ya estaba al día.

### 01/12/2026 · Arvox Turnos · «Resumen»: cómo viene el negocio
- **Qué cambió (como lo ve el usuario):** sección nueva en el menú con los ingresos estimados, turnos atendidos, clientes nuevos y que volvieron, servicios más vendidos, turnos perdidos y cuántos reservaron solos por el link, por mes (con comparación con el mes anterior) o desde el principio. La dueña ve cada profesional; cada profesional ve lo suyo. Funciona en el celular y en la computadora.
- **Para contenido:** sí: «¿Sabés cuánto facturaste este mes?», con una captura del negocio de ejemplo (nunca con números de una clienta real).
- **Actualizar:** página de Arvox Labs (sumar «resumen del mes» a lo que hace Arvox Turnos) y presentación de Arvox Turnos; la guía ya está actualizada.
- **Referencia:** `67c4b92`
- **Revisado el 02/12/2026:** página de Arvox Labs (`7bfdacd`: seña también con Mercado Pago y resumen del mes), presentación de Arvox Turnos (`40c87e0`, publicada de nuevo) e ideas en `instagram/planificacion.md`; la guía ya estaba al día.

### 30/11/2026 · Arvox Labs · Página web y manual de marca publicados
- **Qué cambió:** `arvoxlabs.com.ar` en línea, con los dos productos, cómo trabajamos, nosotros y contacto; manual de marca en `/marca`; imagen para compartir.
- **Para contenido:** post 01 de presentación (hecho).
- **Actualizar:** nada.

### 28/11/2026 · Arvox Gym · Compartir foto con plantillas y stickers
- **Qué cambió:** el alumno arma una foto para redes con plantillas (por ejemplo «Polaroid negra»), stickers con su racha, sus clases del mes y la ubicación del gimnasio.
- **Para contenido:** sí, ideal para una colaboración con BMC (con permiso del alumno que aparezca).
- **Actualizar:** nada (la página ya menciona rachas y ranking).

### 27/11/2026 · Arvox Gym · Caja: efectivo guardado y retención sobre transferencias
- **Qué cambió:** la caja lleva la plata de días anteriores (efectivo guardado, con aportes, retiros y conteo) y descuenta sola la retención de ingresos brutos de las transferencias.
- **Para contenido:** posible, para dueños de gimnasios («la caja cierra sola»).
- **Actualizar:** nada (la página habla de caja diaria).

### 27/11/2026 · Arvox Turnos · Seña por transferencia
- **Qué cambió:** el negocio puede pedir una seña por servicio; el cliente ve los datos para transferir y, si no paga a tiempo, el turno se libera solo. Se habilita negocio por negocio.
- **Para contenido:** sí, cuando esté en uso.
- **Actualizar:** página (ya lo dice), guía de Arvox Turnos (pregunta frecuente).

### 27/11/2026 · Arvox Turnos · Guía de uso dentro de la app
- **Qué cambió:** guía paso a paso en `turnos.arvoxlabs.com.ar/guia`, con acceso desde Configuración y Mi perfil → Ayuda.
- **Para contenido:** posible («así se configura tu página de turnos»).
- **Actualizar:** nada.

### 26/11/2026 · Arvox Gym · Rachas con el historial del sistema anterior
- **Qué cambió:** las rachas de los alumnos suman los días con clase del sistema viejo del gimnasio.
- **Para contenido:** no.
- **Actualizar:** nada.

### 21/11/2026 · Arvox Turnos · Google Calendar y dominio propio
- **Qué cambió:** cada turno se copia en el Google Calendar de la profesional; la app pasó a `turnos.arvoxlabs.com.ar`.
- **Para contenido:** sí.
- **Actualizar:** nada (la página ya lo dice).
