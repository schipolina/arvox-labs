# Reunión con CEF: preguntas para el desarrollo

Lo que falta saber para programar multisede, trail y Mercado Pago, y para ponerlos en marcha. Lo ya respondido está en `gym-system-managment/docs/especificacion_multisede_borrador.md` (tres rondas, 15/11/2026).

Cada pregunta trae una **propuesta**: si les sirve, alcanza con un «sí». Las marcadas con ⚑ definen cómo se programa: sin respuesta, esa parte no arranca.

---

## 1. Lo que quedó pendiente

**1.1 Precios.** Los planes de cada sede, los multisede, la cuota del trail y los combinados (gimnasio + trail).
> Respuesta:

**1.2 ⚑ En un plan combinado, ¿qué parte del precio es del trail?** Sirve para la liquidación entre unidades.
> Propuesta: el precio de la cuota del trail sola; el resto es del gimnasio.
> Respuesta:

**1.3 Días de gracia del trail.** Cuántos días sigue con acceso el corredor después del 10.
> Propuesta: 5 días.
> Respuesta:

**1.4 Porcentaje de cada socio en cada unidad** (Barrio Norte, Yerba Buena, Trail).
> Respuesta:

**1.5 Corredor que empieza a mitad de mes** (por ejemplo, el 20). ¿Paga la cuota entera, una parte, o su primer período va hasta el 10 del mes siguiente al próximo?
> Propuesta: paga la cuota entera y su primer período va del 20/11 al 10/1. Nunca paga menos de un mes y el período siempre cierra el 10.
> Respuesta:

**1.6 ¿Hace falta un botón «Continúo» para el corredor?**
> Propuesta: no. Los días de gracia ya le mantienen el acceso, y quien no sigue se da de baja.
> Respuesta:

---

## 2. Mercado Pago

El alumno compra o renueva su plan y el corredor paga su cuota desde el celular. El plan o la cuota se cargan solos cuando Mercado Pago aprueba el pago, y la plata va directo a la cuenta de CEF.

**2.1 ⚑ ¿Una cuenta de Mercado Pago para todo CEF, o una por unidad?**
- A. Una sola. Cada pago se anota en su unidad (o en las dos, si es combinado) y el reparto lo hace la liquidación.
- B. Una por unidad. Un plan combinado no se puede cobrar en un solo pago: habría que cobrarlo dos veces, o en una unidad y compensar en la liquidación.
> Propuesta: A.
> Respuesta:

**2.2 ⚑ ¿De quién es esa cuenta?** ¿Está a nombre de CEF (o de la sociedad) o de un socio? ¿Tiene la identidad validada? ¿Quién factura (está dado de alta en ARCA)?
> Respuesta:

**2.3 ¿Quién la conecta?** La conecta en la app, con un botón, quien administra la cuenta: CEF no nos pasa ninguna clave. ¿Quién va a ser y cuándo lo hacemos juntos?
> Respuesta:

**2.4 ⚑ ¿Qué se paga online?**
> Propuesta: la cuota del trail, los planes combinados y los planes de gimnasio que marquen como «se vende online» (en BMC, los mensuales).
> Respuesta:

**2.5 ¿El precio online es el de lista?** Mercado Pago cobra una comisión por venta (al instante, cerca del 7,6 % con IVA; menos si la plata se libera días después).
> Propuesta: precio de lista, y la comisión la absorbe CEF. Se ve en el dashboard.
> Respuesta:

**2.6 ⚑ En un combinado, ¿la comisión se reparte entre gimnasio y trail en la misma proporción que el precio?**
> Propuesta: sí.
> Respuesta:

**2.7 Medios de pago.**
> Propuesta: tarjetas y dinero en cuenta, en un pago. Sin efectivo en Rapipago o Pago Fácil, porque se aprueban días después; para eso está el mostrador.
> Respuesta:

**2.8 ¿Los pagos online pasan por la caja de la sede?**
> Propuesta: no. Son un canal aparte, «Mercado Pago», por unidad, que suman en el dashboard y en la liquidación sin tocar el cierre de caja. Así lo eligió BMC.
> Respuesta:

**2.9 ¿Quién hace las devoluciones?**
> Propuesta: el administrador, desde la cuenta de Mercado Pago. La app avisa que hay que anular el plan.
> Respuesta:

**2.10 ¿Cómo facturan los cobros online?** (para el contador)
> Propuesta: como hoy las transferencias, a mano, con el listado de pagos online de la app.
> Respuesta:

**2.11 ¿Débito automático de la cuota del trail?** Es fija todos los meses, así que es la candidata natural.
> Propuesta: no al principio. Primero, aviso antes del 10 con botón «Pagar». Si cuesta que paguen a tiempo, lo sumamos después.
> Respuesta:

---

## 3. Para ponerlos en marcha

**3.1 Marca.** Logo (en SVG o PNG grande, con y sin fondo), colores, el nombre que ven los alumnos en la app y el logo de CEF Trail.
> Respuesta:

**3.2 Dirección de la app.** Por ejemplo `cef.<dominio de Arvox Gym>`.
> Propuesta: `cef`.
> Respuesta:

**3.3 Cada sede.** Dirección, WhatsApp de contacto, horarios de los turnos con su cupo, y si cancelación y reservas tienen las mismas reglas en las dos sedes.
> Respuesta:

**3.4 ⚑ El personal.** Por persona: nombre, email, celular, y rol en cada unidad (socio, mostrador o entrenador; una persona puede tener varios).
> Respuesta:

**3.5 Alumnos y corredores actuales.** Se registran solos desde un link. ¿Cómo se lo hacemos llegar? ¿Grupos de WhatsApp, Instagram, en el mostrador?
> Propuesta: un mensaje armado para cada canal y un cartel con QR para cada sede.
> Respuesta:

**3.6 ⚑ Fecha.** ¿Desde cuándo quieren usarla? ¿Arrancan las dos sedes y el trail juntos, o primero una?
> Propuesta: las tres unidades juntas en la semana 5, como en la presentación.
> Respuesta:

**3.7 El contacto.** ¿Quién responde las dudas y prueba lo nuevo antes de que lo vean los alumnos? ¿Por qué canal (un grupo de WhatsApp)?
> Respuesta:

**3.8 Datos de los alumnos.** Cada gimnasio es responsable de los datos de sus alumnos (Ley 25.326). ¿Quién de CEF acepta los términos y la política de privacidad?
> Respuesta:

---

## 4. Lo comercial (si no quedó cerrado)

**4.1** Alcance, precio de la implementación, abono mensual y forma de pago (plan multisede, tarea 0.2).
> Respuesta:
