# Kit para agencias: Arvox Turnos

Lo que se le manda a una agencia que vende Arvox Turnos a comisión. Precio decidido el 03/12/2026.

Última actualización: 04/12/2026 (demo online). Ver también `kit-agencia-arvox-gym.md` (mismo esquema de comisión) y `reunion-angeles-2026-12-02.md`.

## Para quién es

Profesionales que atienden solos o con poco personal y hoy dan turnos por WhatsApp: nutrición, kinesiología, odontología, psicología, estética, uñas, depilación, peluquería y barbería, entrenamiento personal, clases particulares. **No** para clínicas con secretaria ni para reservas por noche (cabañas, alojamientos: eso es desarrollo a medida).

## Qué se le manda

| Material | Dónde | Para qué |
| --- | --- | --- |
| Página de presentación | https://claude.ai/artifact/74Lkoiqq9mbZhBJVfmqzHw (fuente: `app-turnos/presentacion/presentacion.html`; se republica cuando cambia) | El link para el primer contacto: tiene un ejemplo para tocar (masajes, nutrición, barbería) y los planes |
| PDF de venta | `ventas/arvox-turnos/Arvox-Turnos.pdf` (fuente: `arvox-turnos-ventas.html`; se regenera con `python render.py`) | Se puede mandar tal cual a la profesional. 10 páginas con la marca de Arvox Labs y el azul de Turnos: el problema, cómo funciona, capturas reales del lado del cliente y de la profesional, el plan Pro y los planes con precio |
| Demo online | https://turnos.arvoxlabs.com.ar/demo | La profesional responde cinco preguntas y entra a su propio negocio de ejemplo (agenda, clientes, resumen) por 48 horas. Puede reservar como cliente desde su celular y ver cómo le llega el turno. Nos llegan sus datos para escribirle |
| Guía de uso | `turnos.arvoxlabs.com.ar/guia` | Para quien ya se interesó y quiere ver cómo se usa |
| Este documento | Resumido en un mensaje (abajo) | Precio, comisión y qué no prometer |

La demo tiene un límite: **5 demos por día desde una misma conexión** (todos los equipos de un mismo wifi cuentan juntos). Si la agencia va a mostrarla a muchas profesionales desde su oficina, avisar a Santiago para subir el límite.

## Precio (decidido el 03/12/2026; plan Base el 04/12/2026)

No hay plan gratis: **el primer mes es gratis** y después la profesional paga su plan.

| Plan | Precio | Qué incluye |
| --- | --- | --- |
| Base | **$15.000 por mes** (el primer mes, gratis) | Turnos ilimitados, link de turnos con su estilo, agenda, confirmar y recordar por WhatsApp con un toque, avisos, bloqueos, clientes, seña por transferencia, Google Calendar |
| Full | **$18.000 por mes** | Todo lo del plan Base y seña con Mercado Pago |
| Pro | **$25.000 por mes** | El Full + recordatorios que se mandan solos por WhatsApp con botones «Confirmo» y «No puedo ir», **hasta 80 turnos por mes** (un recordatorio por turno). **Próximamente** |
| Pro sin límite | **$40.000 por mes** | Lo mismo, sin tope de turnos. Para profesionales con más de 80 turnos por mes. **Próximamente** |

Sin costo de implementación. La prueba piloto también tiene el primer mes gratis y después paga como todos.

Referencia de mercado (03/12/2026): AgendaPro arranca en $13.900 por mes con recordatorios automáticos incluidos. Nuestro diferencial: la página con la marca de la profesional, sin que el cliente cree cuenta, y la confirmación desde su propio WhatsApp.

Un solo número de WhatsApp («Arvox») manda los recordatorios de todas las profesionales; el mensaje nombra a la profesional. Por qué el tope: cada recordatorio lo cobra Meta (US$ 0,026; ~$63 por turno con dólar tarjeta a $2.200). Con 80 turnos el plan deja lo mismo que el Full; en promedio la mayoría usa menos y deja más; más arriba, se pasa al plan sin límite. Cuentas en `app-turnos/docs/idea_producto.md` (actualización del 03/12/2026).

## Comisión

**20% de cada mes que la profesional paga**, mientras siga siendo cliente: $3.000 por mes en el Base, $3.600 en el Full, $5.000 en el Pro y $8.000 en el Pro sin límite. Mismas reglas que en Gym (registro del cliente a nombre de la agencia por 60 días, pago dentro de los 10 días del mes siguiente). El plazo, igual que en Gym, está sin decidir.

## Cómo se reparte el trabajo

A diferencia de Gym, Turnos se puede vender sin demo en vivo: la página tiene el ejemplo para tocar y la demo online deja probar la app entera. La agencia manda los links y, si la profesional se interesa, le pasa el contacto a Santiago, que arma su página con ella (el primer mes es gratis). Quien pide la demo ya nos deja su WhatsApp: conviene avisar a Santiago qué profesionales vienen de la agencia, para registrarlas a su nombre.

## Qué no prometer

- Los recordatorios automáticos ni el plan Pro ($25.000 y $40.000): «Próximamente», sin fecha.
- Reservas por noche ni varias sucursales.
- App en la tienda: es una página que se instala en el celular.
- Que la demo se conserva: se borra sola a las 48 horas. Lo que cargue ahí no pasa a su cuenta real.

## Mensaje para mandarle a la agencia

```
¡Hola Ángeles! Te paso lo de Arvox Turnos:

• Presentación en PDF (adjunta), se puede mandar tal cual
• Página con un ejemplo para tocar: https://claude.ai/artifact/74Lkoiqq9mbZhBJVfmqzHw
• Demo para probarla entera: https://turnos.arvoxlabs.com.ar/demo (cada una arma su negocio de ejemplo y lo usa 48 horas)
• Es para profesionales que atienden solos y hoy dan turnos por WhatsApp (nutri, kine, estética, uñas, barberías…)

Planes: Base a $15.000 por mes y Full a $18.000 (suma la seña con Mercado Pago), los dos con turnos ilimitados. El primer mes es gratis. Cuando estén los recordatorios automáticos por WhatsApp, se suma el Pro: $25.000 hasta 80 turnos por mes, o $40.000 sin límite.

Comisión: la misma que en Gym, 20% de cada mes que paga la profesional.

Si alguien se interesa, me pasás el contacto y armamos su página juntos.
```
