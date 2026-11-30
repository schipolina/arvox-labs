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

- Fecha: 30/11/2026
- Arvox Turnos (`app-turnos`, rama `main`): hasta `fc5a5ff`
- Arvox Gym (`gym-system-managment`, rama `main`): hasta `da6124e`
- Página (`arvoxlabs-web`, rama `main`): hasta `101f489`

## Pendientes de revisar

_(Ninguna.)_

## Revisadas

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
