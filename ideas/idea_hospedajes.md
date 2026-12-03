# Reservas de hospedajes — idea de producto

**Estado:** idea, para más adelante (03/12/2026). Antes de programar, se valida con 3 a 5 complejos (preguntas al final).
**Decidido (03/12/2026):** es un **producto aparte** de Arvox Turnos (nombre provisorio: «Arvox Hospedajes»). Reutiliza piezas de turnos, como se hizo con el gimnasio, pero no se mezcla con ella: las reglas de disponibilidad y de precios son demasiado distintas.
**Escrita:** 03/12/2026, a partir de lo hecho en Arvox Turnos.

## La idea en una línea

*«Tus huéspedes ven qué cabaña está libre, reservan y pagan la seña solos; vos no volvés a tener una reserva doble.»*

## Para quién

Hospedajes chicos que hoy se manejan por WhatsApp, transferencia y, muchas veces, también por Booking o Airbnb:

- complejos de cabañas (varias unidades en un mismo lugar);
- una casa o un departamento de alquiler temporario;
- posadas y hosterías chicas.

Foco inicial: Tucumán (Tafí del Valle, El Mollar, San Javier, Raco), con atención personal, igual que turnos.

## El problema (a confirmar en las charlas)

- Reservas dobles entre WhatsApp, Booking y Airbnb, que se anotan en lugares distintos.
- El ida y vuelta para saber qué está libre («¿tenés algo del 14 al 17 para 5?»).
- Calcular el precio a mano con temporadas, fines de semana largos y cantidad de personas.
- Perseguir señas por transferencia y liberar fechas de quien no pagó.

## Cómo funcionaría

**El huésped (sin registrarse):**

1. Entra al link del complejo (desde Instagram, WhatsApp o Google).
2. Elige fechas y cantidad de personas; ve las cabañas libres, con fotos, comodidades y el precio total.
3. Completa nombre, teléfono y lo que pida el complejo (DNI, patente).
4. Paga la seña por transferencia o Mercado Pago; si no paga a tiempo, las fechas se liberan solas.
5. Recibe su link personal para ver o cancelar la reserva.

**El complejo (con cuenta):**

- Calendario de ocupación por cabaña, pensado para el celular.
- Reservas para confirmar, cargar a mano (las que entran por teléfono) o bloquear fechas.
- Precios por temporada y mínimo de noches.
- Avisos por WhatsApp (confirmación, datos de llegada, recordatorio) con botones, como en turnos.
- Resumen del mes: ocupación, ingresos, de dónde vinieron las reservas.

## Qué se reutiliza de Arvox Turnos

- Varios negocios separados, sesiones y permisos (`tenancy.py`).
- Página pública de cada negocio con su link, su marca y sus fotos (Cloudinary).
- Clientes sin cuenta, identificados por teléfono y por su link personal.
- Seña por transferencia con vencimiento, y el módulo `arvox_mercadopago` (cobros, avisos, devoluciones), que ya está pensado para sumarse a otra app.
- Botones de WhatsApp, notificaciones al celular, Google Calendar, Resumen.
- Despliegue en Render, Sentry, PWA, guía de uso.

Estimación: más o menos la mitad del trabajo ya existe.

## Qué es nuevo

1. **Disponibilidad por noches.** Cada cabaña es una unidad con capacidad. Las reservas son rangos de fechas (entrada y salida) que no se pueden superponer en la misma unidad. Se resuelve en PostgreSQL con la misma técnica de turnos (`btree_gist`, con rangos de días).
2. **Precios.** Lo más trabajoso de diseñar:
   - precio por noche según temporada (alta, baja) y día (fin de semana, fin de semana largo);
   - mínimo de noches por temporada;
   - recargo por persona extra, descuento por estadía larga.

   Tiene que ser simple de cargar o no se usa.
3. **Sincronización con Booking y Airbnb por iCal.** Cada cabaña exporta su calendario y lee el de Booking y el de Airbnb.
   - Es gratis y no necesita permisos.
   - Límite: esas plataformas actualizan cada unas horas, no al instante, así que queda un margen chico de reserva doble que hay que explicar.
   - La conexión directa e instantánea (channel manager) exige certificarse como socio de cada plataforma: no es para el principio.
4. **Seña como porcentaje** (por ejemplo, 30 a 50 %) y saldo al llegar.
5. **Política de cancelación**, elegida por el complejo: hasta cuándo se devuelve la seña.

**Para después:**
- limpieza entre huéspedes;
- registro de pasajeros (si la provincia lo pide);
- facturación;
- extras (desayuno, leña).

## Cuánto hay que desarrollar

Primera versión para probar con un complejo real: cabañas, calendario, página pública, reserva con seña, precios por temporada e iCal. Es un trabajo de escala parecida a las Etapas 1 a 3 de turnos. Lo que más puede estirarlo es el diseño de los precios y probar bien la sincronización con Booking.

## Competencia (a revisar antes de decidir)

Hay programas internacionales para hospedajes (por ejemplo Lodgify, Cloudbeds, Beds24), en general cobrados en dólares, en parte en inglés y sin atención personal. Falta relevar opciones argentinas y lo que cobran. El espacio es el mismo que en turnos: precio en pesos, simple y con alguien que te ayuda a cargarlo.

## A favor y en contra

**A favor:**
- Cada reserva vale mucho más que un turno: el complejo puede pagar un abono más alto que una profesional.
- Mucha oferta de cabañas cerca de Tucumán.
- El problema de las reservas dobles es concreto y se entiende rápido.

**En contra:**
- Muy de temporada (enero, julio, fines de semana largos): el uso y quizá la disposición a pagar varían en el año.
- La sincronización con Booking y Airbnb siempre va a tener algún límite.
- Es un tercer producto mientras Arvox Turnos está en piloto y Arvox Gym suma pagos online.

## Preguntas para validar (3 a 5 complejos)

1. ¿Cuántas unidades tenés? ¿Para cuántas personas cada una?
2. ¿Cómo te llegan las reservas hoy? ¿Qué parte por WhatsApp, por Booking, por Airbnb, por otro lado?
3. ¿Dónde anotás las reservas? ¿Te pasó alguna reserva doble? ¿Qué hiciste?
4. ¿Cómo armás el precio? ¿Temporadas, mínimo de noches, precio por persona?
5. ¿Pedís seña? ¿Cuánto, cómo la cobrás y qué pasa si no la pagan?
6. ¿Qué te lleva más tiempo de manejar las reservas?
7. ¿Usás o probaste algún programa para esto? ¿Por qué lo dejaste o por qué no?
8. ¿Cuánto pagarías por mes por algo que resuelva esto? (mostrar tres opciones en pesos)

## Próximos pasos (cuando se retome)

1. Charlas con 3 a 5 complejos; anotar las respuestas acá.
2. Relevar la competencia argentina y sus precios.
3. Si se valida: especificación del MVP (como `app-turnos/docs/especificacion_mvp_turnos_v0.1.md`) y nombre definitivo.
