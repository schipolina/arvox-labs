// Generic deck "Arvox Gym" for a one-site gym. node build.js → Arvox-Gym.pptx
// (upload to Google Drive and open it as Google Slides to edit it there).
// Screens: capturas/ (capture.mjs, fake database bmc_videos) framed into marcos/ (python frames.py).
// Same building blocks as ../cef/build.js.
const pptxgen = require('pptxgenjs')
const path = require('path')
const { applyTheme } = require('./apply_theme.js')

// Grays of the Arvox brand; the accent is the app's green, as in the screens.
const THEME = {
  name: 'Arvox Gym',
  headFontFace: 'Archivo',
  bodyFontFace: 'Archivo',
  colors: {
    dk1: '111111', lt1: 'F2F2F2', dk2: '1E1E1E', lt2: 'A7A7A7',
    accent1: 'A6CE38', accent2: 'FF7A1A', accent3: '2A2A2A', accent4: '616161', accent5: '3A3A3A', accent6: '3D8BFF',
    hlink: 'A6CE38', folHlink: 'FF7A1A',
  },
}
const pres = new pptxgen()
pres.layout = 'LAYOUT_WIDE' // 13.333 x 7.5
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace }
pres.title = 'Arvox Gym'
pres.author = 'Arvox Labs'
const C = pres.SchemeColor
const img = (f) => path.join(__dirname, f)
const PHONE = 1238 / 2600 // framed phone, width / height
const LAPTOP = 2800 / 1750 // framed laptop, width / height
const ARVOX = 140 / 832

pres.defineSlideMaster({
  title: 'Portada',
  background: { color: THEME.colors.dk1 },
  objects: [
    { placeholder: { options: { name: 'title', type: 'title', x: 0.7, y: 2.0, w: 7.6, h: 1.9, fontSize: 48, bold: true, color: C.background1, align: 'left', valign: 'top', margin: 0 }, text: '' } },
  ],
})
pres.defineSlideMaster({
  title: 'Contenido',
  background: { color: THEME.colors.dk1 },
  objects: [
    { placeholder: { options: { name: 'title', type: 'title', x: 0.7, y: 0.6, w: 9.4, h: 0.75, fontSize: 34, bold: true, color: C.background1, align: 'left', valign: 'top', margin: 0 }, text: '' } },
    { placeholder: { options: { name: 'body', type: 'body', x: 0.7, y: 1.38, w: 9.4, h: 0.45, fontSize: 16, color: C.background2, align: 'left', valign: 'top', margin: 0 }, text: '' } },
    { image: { path: img('assets/arvox-h-neg.png'), x: 11.35, y: 6.95, w: 1.3, h: 1.3 * ARVOX } },
  ],
  slideNumber: { x: 0.7, y: 6.9, w: 0.6, h: 0.3, fontSize: 10, color: C.background2, fontFace: 'Archivo' },
})

function eyebrow(slide, text, x, y, color = C.accent1) {
  slide.addShape(pres.shapes.OVAL, { x, y: y + 0.09, w: 0.12, h: 0.12, fill: { color }, line: { color, width: 0 }, objectName: 'eyebrow-dot' })
  slide.addText(text, { x: x + 0.22, y, w: 6, h: 0.3, fontSize: 12, bold: true, charSpacing: 2, color: C.background2, margin: 0, isTextBox: true, objectName: 'eyebrow' })
}
function chip(slide, text, x, y, w, color, { outline = false, textColor } = {}) {
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h: 0.42, rectRadius: 0.21, fill: outline ? { color: C.text1 } : { color }, line: { color, width: outline ? 1.5 : 0 } })
  slide.addText(text, { x, y, w, h: 0.42, fontSize: 14, bold: true, color: textColor || (outline ? color : C.text1), align: 'center', valign: 'middle', margin: 0, isTextBox: true, objectName: 'chip' })
}
const status = (slide, ready) => (ready ? chip(slide, 'Ya funciona', 10.6, 0.65, 2.0, C.accent1) : chip(slide, 'Próximamente', 10.6, 0.65, 2.0, C.accent1, { outline: true }))
const content = (section, title, sub, ready) => {
  const s = pres.addSlide({ masterName: 'Contenido', sectionTitle: section })
  s.addText(title, { placeholder: 'title' })
  s.addText(sub, { placeholder: 'body' })
  if (ready !== undefined) status(s, ready)
  return s
}
const phone = (s, f, x, y, h, alt) => s.addImage({ path: img(`marcos/${f}.png`), x, y, w: h * PHONE, h, altText: alt })
const laptop = (s, f, x, y, w, alt) => s.addImage({ path: img(`marcos/${f}.png`), x, y, w, h: w / LAPTOP, altText: alt })
const caption = (s, t, x, y, w) => s.addText(t, { x, y, w, h: 0.4, fontSize: 15, bold: true, color: C.background1, align: 'center', margin: 0, isTextBox: true })
function points(s, items, x, y, w, { color = C.accent1, gap = 0.95 } = {}) {
  items.forEach(([lead, detail], i) => {
    const yy = y + i * gap
    s.addShape(pres.shapes.OVAL, { x, y: yy + 0.1, w: 0.14, h: 0.14, fill: { color }, line: { color, width: 0 } })
    s.addText(
      [
        { text: lead, options: { bold: true, fontSize: 17, color: C.background1, breakLine: !!detail } },
        ...(detail ? [{ text: detail, options: { fontSize: 14, color: C.background2 } }] : []),
      ],
      { x: x + 0.35, y: yy, w: w - 0.35, h: gap - 0.1, valign: 'top', margin: 0, isTextBox: true },
    )
  })
}
const card = (s, x, y, w, h, accent = false) =>
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.15, fill: { color: C.text2 }, line: { color: accent ? C.accent1 : C.accent5, width: accent ? 2 : 1 } })

// 1. Cover
pres.addSection({ title: 'Presentación' })
let s = pres.addSlide({ masterName: 'Portada', sectionTitle: 'Presentación' })
eyebrow(s, 'ARVOX GYM', 0.7, 1.35)
s.addText('Tu gimnasio, ordenado desde el celular', { placeholder: 'title' })
s.addText('Turnos, planes, caja y planificaciones en una sola app, con tu marca.', { x: 0.7, y: 3.95, w: 7.0, h: 1.0, fontSize: 20, color: C.background2, valign: 'top', margin: 0, isTextBox: true })
s.addImage({ path: img('assets/arvox-h-neg.png'), x: 0.7, y: 6.65, w: 1.9, h: 1.9 * ARVOX, altText: 'Arvox Labs' })
s.addText('Diciembre de 2026', { x: 2.85, y: 6.6, w: 3, h: 0.42, fontSize: 12, color: C.background2, valign: 'middle', margin: 0, isTextBox: true })
phone(s, 'm-home', 9.0, 0.45, 6.6, 'Inicio de la app del alumno')
s.addNotes('Somos Arvox Labs, de Tucumán. Arvox Gym ya funciona todos los días en BMC Centro de Entrenamiento. Las pantallas que van a ver son de la app real, con datos inventados.')

// 2. Today vs. with Arvox Gym
pres.addSection({ title: 'El problema' })
s = pres.addSlide({ masterName: 'Contenido', sectionTitle: 'El problema' })
s.addText('De WhatsApp y planillas a una sola app', { placeholder: 'title' })
const today = [
  ['Turnos por WhatsApp', 'Mensajes a toda hora para reservar o cancelar'],
  ['La caja en una planilla', 'O en un cuaderno, y a fin de mes no cierra'],
  ['Rutinas en papel o en Excel', 'Y el alumno no sabe qué le toca hoy'],
]
eyebrow(s, 'HOY', 0.7, 1.85, C.accent4)
today.forEach(([t, d], i) => {
  const y = 2.35 + i * 1.3
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.7, y, w: 4.9, h: 1.05, rectRadius: 0.12, fill: { color: C.text2 }, line: { color: C.accent5, width: 1, dashType: 'dash' } })
  s.addText(
    [
      { text: t, options: { bold: true, fontSize: 18, color: C.background1, breakLine: true } },
      { text: d, options: { fontSize: 14, color: C.background2 } },
    ],
    { x: 0.95, y, w: 4.5, h: 1.05, valign: 'middle', margin: 0, isTextBox: true },
  )
})
s.addText('→', { x: 5.75, y: 3.6, w: 0.8, h: 0.8, fontSize: 40, bold: true, color: C.accent1, align: 'center', valign: 'middle', margin: 0, isTextBox: true })
eyebrow(s, 'CON ARVOX GYM', 6.7, 1.85)
card(s, 6.7, 2.35, 5.9, 3.65, true)
s.addText('Todo el gimnasio en un lugar', { x: 7.0, y: 2.6, w: 5.3, h: 0.5, fontSize: 22, bold: true, color: C.background1, margin: 0, isTextBox: true })
chip(s, 'Alumnos', 7.0, 3.25, 1.25, C.accent1)
chip(s, 'Profes', 8.4, 3.25, 1.1, C.accent1)
chip(s, 'Mostrador', 9.65, 3.25, 1.45, C.accent1)
chip(s, 'Vos', 11.25, 3.25, 0.9, C.accent1)
s.addText(
  [
    { text: 'Los alumnos reservan solos y ven su plan', options: { bullet: true, breakLine: true } },
    { text: 'La caja cierra con lo que contaste', options: { bullet: true, breakLine: true } },
    { text: 'Los profes planifican y el alumno ve su rutina', options: { bullet: true, breakLine: true } },
    { text: 'Vos ves los números del mes', options: { bullet: true } },
  ],
  { x: 7.0, y: 3.95, w: 5.4, h: 1.85, fontSize: 16, color: C.background1, paraSpaceAfter: 8, valign: 'top', margin: 0, isTextBox: true },
)
s.addNotes('Hoy los turnos van por WhatsApp, la caja en una planilla y las rutinas en papel. Con Arvox Gym cada uno tiene su parte en la misma app: alumnos, profes, mostrador y el dueño. Si el gimnasio usa otra cosa, ajustar esta diapositiva antes de la reunión.')

// 3–7. What already works
const READY = 'Lo que ya funciona'
pres.addSection({ title: READY })
s = content(READY, 'El alumno lo resuelve desde el celular', 'En uso todos los días en BMC Centro de Entrenamiento.', true)
;[['m-home', 'Su próximo turno y su rutina'], ['m-book', 'Reserva en segundos'], ['m-training', 'La rutina del día, a mano']].forEach(([f, t], i) => {
  const h = 4.45, cx = 2.6 + i * 4.05
  phone(s, f, cx - (h * PHONE) / 2, 2.0, h, t)
  caption(s, t, cx - 2.0, 6.5, 4.0)
})
s.addNotes('El alumno ve su próximo turno, reserva y cancela (si cancela a tiempo recupera la clase) y ve la rutina que le cargó el profe. Se instala en el celular desde el navegador, sin tiendas.')

s = content(READY, 'Ganas de volver: racha, ranking y su plan', 'Lo que hace que el alumno abra la app aunque no tenga que reservar.', true)
;[['m-home2', 'Semanas seguidas entrenando'], ['m-ranking', 'Ranking del mes y del año'], ['m-plan', 'Sus clases y cuándo vence']].forEach(([f, t], i) => {
  const h = 4.45, cx = 2.6 + i * 4.05
  phone(s, f, cx - (h * PHONE) / 2, 2.0, h, t)
  caption(s, t, cx - 2.0, 6.5, 4.0)
})
s.addNotes('La racha cuenta las semanas seguidas con al menos una clase. El ranking muestra los 5 primeros y el propio puesto. Además arman una foto para las redes con su racha y el logo del gimnasio: publicidad gratis.')

s = content(READY, 'El mostrador: la caja del día, sin planillas', 'Vender un plan carga las clases y el cobro en la caja al mismo tiempo.', true)
laptop(s, 'd-cash', 0.6, 2.1, 7.6, 'Caja del día en la computadora')
phone(s, 'm-sell', 7.55, 2.35, 4.3, 'Vender un plan desde el celular')
points(s, [['Efectivo y transferencias', 'Por separado'], ['Al cerrar', 'Esperado, real y diferencia'], ['Nada se borra', 'Se anula con motivo']], 9.9, 2.6, 2.8, { gap: 1.05 })
s.addNotes('El mostrador abre la caja, vende planes (desde la compu o el celular), registra otros ingresos y gastos y, al cerrar, anota lo contado: la app muestra lo esperado, lo real y la diferencia. Todo queda con quién y cuándo.')

s = content(READY, 'Los profes planifican en minutos', 'Con rutinas modelo; el alumno la sigue en su celular y marca cada clase.', true)
laptop(s, 'd-programs', 0.6, 2.05, 7.6, 'Planificaciones para renovar y alumnos sin planificación')
points(s, [['Para renovar', 'Quién terminó su planificación'], ['Rutinas modelo', 'Se arma juntando rutinas, sin empezar de cero'], ['«Completada»', 'El alumno marca cada clase hecha'], ['Historial', 'Las anteriores quedan a mano']], 8.75, 2.35, 3.9, { gap: 1.05 })
s.addNotes('El profe ve quién terminó su planificación y quién no tiene una. La arma con rutinas modelo de la biblioteca del gimnasio, la asigna y el alumno la ve al instante.')

s = content(READY, 'Vos: el negocio de un vistazo', 'Dashboard del mes e informe semanal, desde la compu o el celular.', true)
laptop(s, 'd-dashboard-money', 0.6, 2.1, 5.85, 'Dashboard con ingresos y gastos del mes')
laptop(s, 'd-weekly', 6.85, 2.1, 5.85, 'Informe semanal')
caption(s, 'Ingresos, gastos y resultado del mes', 0.6, 6.0, 5.85)
caption(s, 'Informe de la semana: cuotas, renovaciones, alertas', 6.85, 6.0, 5.85)
s.addNotes('El dashboard compara el mes con el anterior: ingresos por plan, forma de pago y gastos por categoría. El informe semanal resume cuotas cobradas, quién no renovó y alertas.')

// 8. Proof: BMC
s = content(READY, 'Ya lo usa BMC Centro de Entrenamiento', 'Un gimnasio de Tucumán, con todos sus alumnos, todos los días.')
const stats = [
  ['Nov. 2026', 'En uso desde el 11 de noviembre'],
  ['100%', 'De sus alumnos reserva por la app'],
  ['3 semanas', 'De prueba con un grupo de alumnos antes de abrirla a todos'],
]
stats.forEach(([big, small], i) => {
  const x = 0.7 + i * 4.05
  card(s, x, 2.3, 3.8, 3.2, i === 1)
  s.addText(big, { x: x + 0.35, y: 2.75, w: 3.3, h: 1.0, fontSize: 40, bold: true, color: C.accent1, margin: 0, isTextBox: true })
  s.addText(small, { x: x + 0.35, y: 4.05, w: 3.1, h: 1.2, fontSize: 17, color: C.background1, valign: 'top', margin: 0, isTextBox: true })
})
s.addText('Turnos, planes, caja, planificaciones, ranking y rachas: todo en uso diario.', { x: 0.7, y: 5.95, w: 11.0, h: 0.4, fontSize: 15, color: C.background2, margin: 0, isTextBox: true })
s.addNotes('BMC la usa desde el 11/11/2026; desde el 23/11 todos sus alumnos reservan por la app, después de tres semanas de piloto con un grupo. Tenemos el visto bueno de BMC para nombrarlos.')

// 9–11. Your brand, what comes next
const MORE = 'Con tu marca'
pres.addSection({ title: MORE })
s = content(MORE, 'Con tu marca', 'Tus alumnos ven tu gimnasio: tu logo, tus colores y tu ícono en el celular.', true)
;[['m-home', 'Así la ve BMC'], ['m-brand-orange', 'Con tus colores'], ['m-brand-blue', 'O con otros']].forEach(([f, t], i) => {
  const h = 4.2, cx = 1.55 + i * 2.55
  phone(s, f, cx - (h * PHONE) / 2, 2.05, h, t)
  caption(s, t, cx - 1.25, 6.4, 2.5)
})
points(s, [['Se instala en el celular', 'Como una app, sin pasar por las tiendas'], ['Tu logo y tus colores', 'En la app, el ícono y los avisos'], ['Dirección propia', 'Opcional, por ejemplo app.tugimnasio.com.ar'], ['Tus datos son tuyos', 'Copias de seguridad automáticas']], 8.5, 2.2, 4.2, { gap: 1.05 })
s.addNotes('La app sale con la marca del gimnasio: el alumno la instala desde el navegador y le queda su ícono en el celular. La dirección propia (su dominio) es opcional y se cotiza aparte.')

s = content(MORE, 'Lo que viene: pagar desde la app', 'El alumno renueva su plan desde el celular, con Mercado Pago.', false)
card(s, 0.7, 2.3, 5.6, 2.9, true)
s.addText('Mercado Pago', { x: 1.05, y: 2.65, w: 5.0, h: 0.7, fontSize: 32, bold: true, color: C.background1, margin: 0, isTextBox: true })
s.addText('Ya lo estamos probando con pagos reales. Llega primero a BMC y después a cada gimnasio que lo quiera.', { x: 1.05, y: 3.5, w: 4.9, h: 1.6, fontSize: 17, color: C.background2, valign: 'top', margin: 0, isTextBox: true })
points(s, [['Paga desde el celular', 'Elige el plan y paga con Mercado Pago'], ['Se carga solo', 'Las clases quedan cuando se aprueba el pago'], ['Vos elegís', 'Qué planes se pueden pagar desde la app'], ['La plata, a tu cuenta', 'Directo en tu Mercado Pago']], 6.9, 2.4, 5.7, { gap: 1.0 })
s.addNotes('Está en desarrollo: el módulo de Mercado Pago ya funciona en Arvox Turnos y se probó con pagos reales; en Arvox Gym llega primero a BMC. No prometer fecha. La comisión es la de Mercado Pago y la paga el gimnasio.')

// 11. Open access ("pase libre"): mock-ups from cap_mock.mjs
s = content(MORE, '¿Tu gimnasio es de pase libre?', 'Sin turnos ni créditos: el alumno paga su cuota y entra cuando quiere.', false)
laptop(s, 'd-ingresos', 0.6, 2.05, 6.9, 'Pantalla de ingresos del mostrador')
phone(s, 'x-cuota', 7.85, 2.05, 4.3, 'Inicio del alumno con su cuota al día')
phone(s, 'x-ingreso', 10.35, 2.05, 4.3, 'Ingreso registrado con el QR de la entrada')
caption(s, 'El mostrador ve quién entra y si está al día', 0.6, 6.5, 6.9)
caption(s, 'Su cuota, a mano', 7.65, 6.5, 2.45)
caption(s, 'Entra con un QR', 10.15, 6.5, 2.45)
s.addNotes('Modo pase libre: para gimnasios que cobran una cuota con acceso libre. El alumno ve si su cuota está al día, en gracia o vencida; al llegar escanea el QR de la entrada y el mostrador ve en vivo quién entra y su estado. El ingreso también cuenta para el ranking y las rachas. Son diseños sobre la app real: está en borrador (docs/especificacion_pase_libre_borrador.md), sin fecha. Decidido el 3/12/2026: membresías con precio de contado (efectivo y transferencia) y de lista (tarjeta y Mercado Pago), gracia de 5 días, mismo precio de Arvox Gym; la implementación incluye el cartel con el QR, diseñado con su marca, impreso y plastificado. Sin fecha todavía.')

// 11–13. How we start, price, contact
const NEXT = 'Cómo seguimos'
pres.addSection({ title: NEXT })
s = content(NEXT, 'Cómo arrancamos', 'Nosotros lo dejamos listo; ustedes empiezan a usarla.')
const steps = [
  ['1', 'Configuramos', 'Tus planes y precios, tus horarios con sus cupos, tu marca y tus rutinas, para que los profes planifiquen desde el primer día.'],
  ['2', 'Arrancan', 'Los alumnos se registran solos desde el celular. Capacitamos al mostrador y a los profes.'],
  ['3', 'Te acompañamos', 'Soporte directo por WhatsApp. Las mejoras de la app te llegan sin costo extra.'],
]
steps.forEach(([n, what, detail], i) => {
  const x = 0.7 + i * 4.05
  card(s, x, 2.3, 3.8, 3.5, i === 0)
  s.addText(n, { x: x + 0.35, y: 2.55, w: 1.0, h: 0.8, fontSize: 40, bold: true, color: C.accent1, margin: 0, isTextBox: true })
  s.addText(what, { x: x + 0.35, y: 3.4, w: 3.1, h: 0.5, fontSize: 22, bold: true, color: C.background1, margin: 0, isTextBox: true })
  s.addText(detail, { x: x + 0.35, y: 4.0, w: 3.15, h: 1.7, fontSize: 14, color: C.background2, valign: 'top', margin: 0, isTextBox: true })
})
s.addNotes('Los alumnos no se pasan de un sistema a otro: se registran solos. Plazo: lo hablamos en la reunión (depende de cuándo esté lista la instalación para varios gimnasios).')

s = content(NEXT, 'Inversión', 'Todo incluido: la app con tu marca, actualizaciones, soporte y copias de seguridad.')
card(s, 0.7, 2.3, 5.6, 3.7, true)
eyebrow(s, 'ABONO MENSUAL', 1.05, 2.6)
s.addText('$ 60.000', { x: 1.05, y: 3.05, w: 5.0, h: 1.0, fontSize: 54, bold: true, color: C.accent1, margin: 0, isTextBox: true })
s.addText('por mes', { x: 1.05, y: 4.05, w: 5.0, h: 0.4, fontSize: 18, color: C.background1, margin: 0, isTextBox: true })
s.addText('Para un gimnasio con una sede.', { x: 1.05, y: 4.65, w: 4.95, h: 0.9, fontSize: 14, color: C.background2, valign: 'top', margin: 0, isTextBox: true })
points(s, [['Implementación: $ 100.000', 'Un solo pago: configuración, tus rutinas, tu marca y capacitación'], ['Dirección propia', 'Opcional, se cotiza aparte']], 6.9, 2.4, 5.7, { gap: 1.15 })
s.addNotes('Si no querés mostrar el precio, en Google Slides: clic derecho sobre esta diapositiva → «Omitir diapositiva». No están definidos (sumarlos acá si se deciden): ajuste por inflación, permanencia mínima, límite de alumnos y si Mercado Pago se cobra aparte.')

s = pres.addSlide({ masterName: 'Portada', sectionTitle: NEXT })
eyebrow(s, 'GRACIAS', 0.7, 1.35)
s.addText('Hablemos', { placeholder: 'title' })
const contact = [['WhatsApp', '+54 9 381 652-3198'], ['Email', 'arvoxlabs@gmail.com'], ['Web', 'arvoxlabs.com.ar'], ['Instagram', '@arvoxlabs']]
contact.forEach(([k, v], i) => {
  s.addText([{ text: k.toUpperCase(), options: { fontSize: 12, bold: true, charSpacing: 2, color: C.background2, breakLine: true } }, { text: v, options: { fontSize: 22, bold: true, color: C.background1 } }], { x: 0.7 + (i % 2) * 4.2, y: 3.4 + Math.floor(i / 2) * 1.1, w: 4.0, h: 0.9, valign: 'top', margin: 0, isTextBox: true })
})
s.addImage({ path: img('assets/arvox-h-neg.png'), x: 0.7, y: 6.65, w: 1.9, h: 1.9 * ARVOX, altText: 'Arvox Labs' })
phone(s, 'm-brand-orange', 9.6, 0.45, 6.6, 'La app con la marca de tu gimnasio')
s.addNotes('Cierre: preguntas y próximos pasos.')

pres.writeFile({ fileName: path.join(__dirname, 'Arvox-Gym.pptx') }).then(async (f) => {
  await applyTheme(f, THEME)
  console.log('written', f)
})
