// Deck "Arvox Gym para CEF Tucumán". node build.js → CEF-Arvox-Gym.pptx (upload to Google Drive to open as Google Slides).
// Screens: capturas/ (cap_real.mjs, cap_mock.mjs) framed into marcos/ (frames.py).
const pptxgen = require('pptxgenjs')
const path = require('path')
const { applyTheme } = require('./apply_theme.js')

const THEME = {
  name: 'Arvox Gym CEF',
  headFontFace: 'Archivo',
  bodyFontFace: 'Archivo',
  colors: {
    dk1: '111111', lt1: 'F2F2F2', dk2: '1E1E1E', lt2: 'A7A7A7',
    accent1: 'F8EC04', accent2: 'F38023', accent3: '2A2A2A', accent4: '616161', accent5: '3A3A3A', accent6: 'FFFFFF',
    hlink: 'F8EC04', folHlink: 'F38023',
  },
}
const pres = new pptxgen()
pres.layout = 'LAYOUT_WIDE' // 13.333 x 7.5
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace }
pres.title = 'Arvox Gym para CEF Tucumán'
pres.author = 'Arvox Labs'
const C = pres.SchemeColor
const img = (f) => path.join(__dirname, f)
const PHONE = 1238 / 2600 // framed phone, width / height
const LAPTOP = 2800 / 1750 // framed laptop, width / height
const ARVOX = 140 / 832
const BADGE = 356 / 390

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
pres.defineSlideMaster({
  title: 'Separador',
  background: { color: THEME.colors.dk1 },
  objects: [
    { placeholder: { options: { name: 'title', type: 'title', x: 0.7, y: 2.6, w: 8.5, h: 1.8, fontSize: 48, bold: true, color: C.background1, align: 'left', valign: 'top', margin: 0 }, text: '' } },
    { image: { path: img('assets/arvox-h-neg.png'), x: 11.35, y: 6.95, w: 1.3, h: 1.3 * ARVOX } },
  ],
})

// Small label with a dot, as in the Arvox brand ("● ARVOX GYM")
function eyebrow(slide, text, x, y, color = C.accent1) {
  slide.addShape(pres.shapes.OVAL, { x, y: y + 0.09, w: 0.12, h: 0.12, fill: { color }, line: { color, width: 0 }, objectName: 'eyebrow-dot' })
  slide.addText(text, { x: x + 0.22, y, w: 6, h: 0.3, fontSize: 12, bold: true, charSpacing: 2, color: C.background2, margin: 0, isTextBox: true, objectName: 'eyebrow' })
}
function chip(slide, text, x, y, w, color, { outline = false, textColor } = {}) {
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h: 0.42, rectRadius: 0.21, fill: outline ? { color: C.text1 } : { color }, line: { color, width: outline ? 1.5 : 0 } })
  slide.addText(text, { x, y, w, h: 0.42, fontSize: 14, bold: true, color: textColor || (outline ? color : C.text1), align: 'center', valign: 'middle', margin: 0, isTextBox: true, objectName: 'chip' })
}
// "Ya funciona" (real screens) or "En desarrollo" (mock-ups), top right
const status = (slide, ready) => (ready ? chip(slide, 'Ya funciona', 10.6, 0.65, 2.0, C.accent1) : chip(slide, 'En desarrollo', 10.6, 0.65, 2.0, C.accent1, { outline: true }))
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
// Rows with a small dot, bold lead and muted detail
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

// 1. Cover
pres.addSection({ title: 'Presentación' })
let s = pres.addSlide({ masterName: 'Portada', sectionTitle: 'Presentación' })
eyebrow(s, 'ARVOX GYM PARA CEF TUCUMÁN', 0.7, 1.35)
s.addText('Una sola app para todo CEF', { placeholder: 'title' })
s.addText('Barrio Norte, Yerba Buena y CEF Trail: los mismos alumnos, en una sola base de datos.', { x: 0.7, y: 3.95, w: 7.0, h: 1.0, fontSize: 20, color: C.background2, valign: 'top', margin: 0, isTextBox: true })
s.addImage({ path: img('assets/cef-iso.png'), x: 0.7, y: 5.15, w: 0.9, h: 0.9, altText: 'Logo de CEF Tucumán' })
s.addImage({ path: img('assets/ceftrail-badge.png'), x: 1.85, y: 5.12, w: 0.96 * BADGE, h: 0.96, altText: 'Logo de CEF Trail' })
s.addImage({ path: img('assets/arvox-h-neg.png'), x: 0.7, y: 6.65, w: 1.9, h: 1.9 * ARVOX, altText: 'Arvox Labs' })
s.addText('Diciembre de 2026', { x: 2.85, y: 6.6, w: 3, h: 0.42, fontSize: 12, color: C.background2, valign: 'middle', margin: 0, isTextBox: true })
phone(s, 'm-home', 9.0, 0.45, 6.6, 'Inicio de la app del alumno con la marca de CEF')
s.addNotes('Presentación: somos Arvox Labs, de Tucumán. Arvox Gym ya funciona todos los días en BMC Centro de Entrenamiento. Lo que les venimos a mostrar: una sola app para las dos sedes y el trail, con su marca. Las pantallas que van a ver tienen datos inventados.')

// 2. Today vs. with Arvox Gym
pres.addSection({ title: 'El problema' })
s = pres.addSlide({ masterName: 'Contenido', sectionTitle: 'El problema' })
s.addText('Hoy, dos apps que no se hablan', { placeholder: 'title' })
const today = [
  ['App de Barrio Norte', 'Sus alumnos, sus planes, su caja'],
  ['App de Yerba Buena', 'Otros alumnos, otros planes, otra caja'],
  ['CEF Trail', 'Por fuera de las dos apps'],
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
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 6.7, y: 2.35, w: 5.9, h: 3.65, rectRadius: 0.15, fill: { color: C.text2 }, line: { color: C.accent1, width: 2 } })
s.addText('Una sola base de alumnos', { x: 7.0, y: 2.6, w: 5.3, h: 0.5, fontSize: 22, bold: true, color: C.background1, margin: 0, isTextBox: true })
chip(s, 'Barrio Norte', 7.0, 3.25, 1.75, C.accent1)
chip(s, 'Yerba Buena', 8.9, 3.25, 1.75, C.accent1)
chip(s, 'CEF Trail', 10.8, 3.25, 1.5, C.accent2)
s.addText(
  [
    { text: 'Una ficha por persona, entrene donde entrene', options: { bullet: true, breakLine: true } },
    { text: 'Planes de una sede, multisede o con trail', options: { bullet: true, breakLine: true } },
    { text: 'Cada sede con su caja; ustedes ven todo junto', options: { bullet: true, breakLine: true } },
    { text: 'Con su marca: su logo y sus colores', options: { bullet: true } },
  ],
  { x: 7.0, y: 3.95, w: 5.4, h: 1.85, fontSize: 16, color: C.background1, paraSpaceAfter: 8, valign: 'top', margin: 0, isTextBox: true },
)
s.addNotes('Hoy pagan dos apps y cada una tiene sus propios alumnos: alguien que entrena en las dos sedes está dos veces, y el trail queda aparte. Con Arvox Gym es una sola app con su marca: una ficha por persona, y cada sede sigue con su caja y su personal.')

// 3–7. What already works
const READY = 'Lo que ya funciona'
pres.addSection({ title: READY })
s = content(READY, 'El alumno lo resuelve desde el celular', 'En uso todos los días en BMC Centro de Entrenamiento.', true)
;[['m-home', 'Su próximo turno y su rutina'], ['m-book', 'Reserva en segundos'], ['m-training', 'La rutina del día, a mano']].forEach(([f, t], i) => {
  const h = 4.45, cx = 2.6 + i * 4.05
  phone(s, f, cx - (h * PHONE) / 2, 2.0, h, t)
  caption(s, t, cx - 2.0, 6.5, 4.0)
})
s.addNotes('Capturas de la app real, con los colores de CEF y datos inventados. El alumno ve su próximo turno, reserva y cancela (si cancela a tiempo recupera la clase), y ve la rutina que le cargó el profe. Se instala en el celular desde el navegador, sin tiendas.')

s = content(READY, 'Ganas de volver: racha, ranking y su plan', 'Lo que hace que el alumno abra la app aunque no tenga que reservar.', true)
;[['m-home2', 'Semanas seguidas entrenando'], ['m-ranking', 'Ranking del mes y del año'], ['m-plan', 'Sus clases y cuándo vence']].forEach(([f, t], i) => {
  const h = 4.45, cx = 2.6 + i * 4.05
  phone(s, f, cx - (h * PHONE) / 2, 2.0, h, t)
  caption(s, t, cx - 2.0, 6.5, 4.0)
})
s.addNotes('La racha cuenta las semanas seguidas con al menos una clase. El ranking muestra los 5 primeros y el propio puesto. Además pueden armar una foto para las redes con su racha y el logo del gimnasio: publicidad gratis para CEF.')

s = content(READY, 'El mostrador: la caja del día, sin planillas', 'Vender un plan carga las clases y el cobro en la caja al mismo tiempo.', true)
laptop(s, 'd-cash', 0.6, 2.1, 7.6, 'Caja del día en la computadora')
phone(s, 'm-sell', 7.55, 2.35, 4.3, 'Vender un plan desde el celular')
points(s, [['Efectivo y transferencias', 'Por separado'], ['Al cerrar', 'Esperado, real y diferencia'], ['Nada se borra', 'Se anula con motivo']], 9.9, 2.6, 2.8, { gap: 1.05 })
s.addNotes('El mostrador abre la caja, vende planes (desde la compu o el celular), registra otros ingresos y gastos, y al cerrar anota lo contado: la app muestra lo esperado, lo real y la diferencia. Todo queda con quién y cuándo.')

s = content(READY, 'Los profes planifican en minutos', 'Con rutinas modelo; el alumno la sigue en su celular y marca cada clase.', true)
laptop(s, 'd-programs', 0.6, 2.05, 7.6, 'Planificaciones para renovar y alumnos sin planificación')
points(s, [['Para renovar', 'Quién terminó su planificación'], ['Rutinas modelo', 'Se arma juntando rutinas, sin empezar de cero'], ['«Completada»', 'El alumno marca cada clase hecha'], ['Historial', 'Las anteriores quedan a mano']], 8.75, 2.35, 3.9, { gap: 1.05 })
s.addNotes('El profe ve quién terminó su planificación y quién no tiene una. La arma con rutinas modelo de la biblioteca del gimnasio, la asigna y el alumno la ve al instante.')

s = content(READY, 'Ustedes: el negocio de un vistazo', 'Dashboard del mes e informe semanal, desde la compu o el celular.', true)
laptop(s, 'd-dashboard-money', 0.6, 2.1, 5.85, 'Dashboard con ingresos y gastos del mes')
laptop(s, 'd-weekly', 6.85, 2.1, 5.85, 'Informe semanal')
caption(s, 'Ingresos, gastos y resultado del mes', 0.6, 6.0, 5.85)
caption(s, 'Informe de la semana: cuotas, renovaciones, alertas', 6.85, 6.0, 5.85)
s.addNotes('El dashboard compara el mes con el anterior: ingresos por plan, forma de pago y gastos por categoría. El informe semanal resume cuotas cobradas, quién no renovó y alertas; también puede llegar por email los lunes.')

// 8–13. What we add for CEF
const NEW = 'Lo que sumamos para CEF'
pres.addSection({ title: NEW })
s = pres.addSlide({ masterName: 'Separador', sectionTitle: NEW })
eyebrow(s, 'PARA CEF', 0.7, 2.05)
s.addText('Lo que sumamos: multisede y CEF Trail', { placeholder: 'title' })
s.addText('Listo para arrancar en enero. Las pantallas que siguen son diseños sobre la app real.', { x: 0.7, y: 4.5, w: 8.0, h: 0.8, fontSize: 18, color: C.background2, valign: 'top', margin: 0, isTextBox: true })
s.addImage({ path: img('assets/cef-iso.png'), x: 9.6, y: 2.6, w: 1.5, h: 1.5, altText: 'Logo de CEF Tucumán' })
s.addImage({ path: img('assets/ceftrail-badge.png'), x: 11.3, y: 2.58, w: 1.55 * BADGE, h: 1.55, altText: 'Logo de CEF Trail' })
s.addNotes('A partir de acá: lo que se suma para CEF. Las pantallas son diseños hechos sobre la app real; se entregan para enero, primero multisede y trail, después Mercado Pago.')

s = content(NEW, 'Un alumno, una ficha, las dos sedes', 'Elige la sede al reservar; su plan dice dónde puede entrenar.', false)
phone(s, 'x-book-sede', 0.9, 2.0, 4.6, 'Reservar eligiendo la sede')
phone(s, 'x-plan-multi', 3.4, 2.0, 4.6, 'Plan multisede y cuota del trail')
points(s, [['Una sola ficha', 'Aunque entrene en las dos sedes y haga trail'], ['Cada sede con lo suyo', 'Turnos, cupos, planes y precios'], ['Planes multisede', 'Una sede, las dos, o combinados con trail'], ['Personal por sede', 'Cada uno ve lo de su sede; ustedes, todo']], 6.3, 2.2, 6.3, { gap: 1.05 })
s.addNotes('Hoy alguien que va a las dos sedes está en dos apps. Con multisede es una persona, con un plan que dice dónde puede entrenar. Cada sede tiene su catálogo, sus turnos y su personal.')

s = content(NEW, 'CEF Trail, dentro de la misma app', 'Cuota mensual, sin turnos: el corredor ve si está al día y paga desde el celular.', false)
phone(s, 'x-trail-ok', 0.9, 2.0, 4.6, 'Corredor con la cuota al día')
phone(s, 'x-trail-due', 3.4, 2.0, 4.6, 'Corredor en días de gracia, con botón para pagar')
points(s, [['Cuota que vence el 10', 'Al día, en gracia o a pagar'], ['Días de gracia', 'Sigue con acceso unos días después del vencimiento'], ['Gimnasio + trail', 'Planes combinados en un solo pago'], ['El plan de carreras', 'Sigue en TrainingPeaks, como hoy']], 6.3, 2.2, 6.3, { color: C.accent2, gap: 1.05 })
s.addNotes('El trail no tiene reservas: es una cuota mensual. La app muestra si el corredor está al día, en gracia o tiene que pagar, y la paga desde el celular. La planificación de carreras sigue en TrainingPeaks.')

s = content(NEW, 'Cada socio ve lo suyo', 'Mismo dashboard: cada uno ve las unidades donde es socio.', false)
laptop(s, 'y-dashboard-units', 0.6, 2.1, 5.85, 'Dashboard del socio A con las tres unidades')
laptop(s, 'y-dashboard-b', 6.85, 2.1, 5.85, 'Dashboard del socio B con Yerba Buena y CEF Trail')
caption(s, 'Socio A: Barrio Norte, Yerba Buena y CEF Trail', 0.6, 6.0, 5.85)
caption(s, 'Socio B: solo Yerba Buena y CEF Trail', 6.85, 6.0, 5.85)
s.addNotes('El socio A es socio de todo CEF: ve las tres unidades juntas o una por una. El socio B es socio de Yerba Buena y del trail: ve solo esas dos, con sus números, su caja y sus alumnos. Barrio Norte no le aparece.')

s = content(NEW, 'Roles: cada uno ve lo de sus unidades', 'Los permisos se dan por sede o por el trail; una persona puede tener varios.', false)
const roles = [
  ['Socio', 'Todo lo de sus unidades: caja, planes y precios, turnos, alumnos, dashboard y liquidación.'],
  ['Mostrador', 'En su sede: abre y cierra la caja, vende planes, reserva por los alumnos y los da de alta. Sin precios ni liquidación.'],
  ['Entrenador', 'En su sede o en el trail: turnos y anotados, fichas y planificaciones de sus alumnos.'],
  ['Alumno', 'Sus reservas, su plan, su rutina y su cuota.'],
]
roles.forEach(([r, d], i) => {
  const y = 2.15 + i * 1.12
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.7, y, w: 6.0, h: 0.98, rectRadius: 0.12, fill: { color: C.text2 }, line: { color: C.accent5, width: 1 } })
  s.addText(r, { x: 0.95, y, w: 1.55, h: 0.98, fontSize: 17, bold: true, color: C.accent1, valign: 'middle', margin: 0, isTextBox: true })
  s.addText(d, { x: 2.5, y, w: 4.05, h: 0.98, fontSize: 13, color: C.background1, valign: 'middle', margin: 0, isTextBox: true })
})
const yes = { text: '●', options: { color: THEME.colors.accent1, align: 'center', fontSize: 16 } }
const yesT = { text: '●', options: { color: THEME.colors.accent2, align: 'center', fontSize: 16 } }
const no = { text: '—', options: { color: THEME.colors.accent4, align: 'center', fontSize: 14 } }
const head = (t, color = THEME.colors.lt2) => ({ text: t, options: { bold: true, color, fontSize: 13, align: 'center' } })
const who = (t) => ({ text: t, options: { bold: true, color: THEME.colors.lt1, fontSize: 14 } })
s.addTable(
  [
    [{ text: '', options: {} }, head('Barrio Norte'), head('Yerba Buena'), head('CEF Trail', THEME.colors.accent2)],
    [who('Socio A'), yes, yes, yesT],
    [who('Socio B'), no, yes, yesT],
    [who('Mostrador de Yerba Buena'), no, yes, no],
    [who('Profe del trail'), no, no, yesT],
  ],
  { x: 7.1, y: 2.15, w: 5.55, colW: [2.25, 1.1, 1.1, 1.1], rowH: 0.72, valign: 'middle', fontFace: 'Archivo', fill: { color: THEME.colors.dk1 }, border: { type: 'solid', pt: 0.75, color: THEME.colors.accent5 }, margin: 0.08 },
)
s.addText('Ejemplo: quién ve qué', { x: 7.1, y: 5.85, w: 5.55, h: 0.35, fontSize: 13, color: C.background2, margin: 0, isTextBox: true })
s.addNotes('Los roles se dan por unidad. Socio: administra sus unidades y ve su liquidación. Mostrador: opera la caja y los alumnos de su sede, sin tocar precios ni ver la liquidación. Entrenador: turnos y planificaciones de su unidad. Una persona puede tener varios roles; por ejemplo, socio de Yerba Buena y profe del trail, y los permisos se suman.')

s = content(NEW, 'Liquidación del mes, sin planillas', 'Cada unidad con su caja; a fin de mes, el reparto entre socios.', false)
laptop(s, 'y-settlement', 0.6, 2.05, 7.6, 'Liquidación del mes por unidad y entre socios')
points(s, [['Por unidad', 'Cobrado, gastos y resultado de cada una'], ['Reparto entre socios', 'Según el porcentaje de cada uno en cada unidad'], ['Cierre del mes', 'Cuando confirman todas las unidades'], ['Cada socio ve su parte', 'Solo de las unidades donde es socio']], 8.75, 2.35, 3.9, { gap: 1.05 })
s.addNotes('Hoy las cuentas entre socios se hacen a mano con planillas separadas. La liquidación toma lo cobrado y gastado de cada unidad, reparte el resultado entre los socios según su porcentaje, y el mes se cierra cuando cada unidad confirma su parte.')

s = content(NEW, 'Con la marca de CEF', 'Sus alumnos ven CEF, no Arvox: su logo, sus colores y su dirección web.', false)
phone(s, 'm-home', 0.9, 2.0, 4.6, 'La app con la marca de CEF')
s.addImage({ path: img('assets/cef-iso.png'), x: 3.75, y: 2.4, w: 1.3, h: 1.3, altText: 'Logo de CEF Tucumán' })
s.addImage({ path: img('assets/ceftrail-badge.png'), x: 3.75, y: 4.0, w: 1.35 * BADGE, h: 1.35, altText: 'Logo de CEF Trail' })
points(s, [['Su dirección', 'Por ejemplo, app.ceftucuman.com.ar'], ['Se instala en el celular', 'Como una app, sin pasar por las tiendas'], ['Sus colores y su logo', 'En la app, el ícono y los avisos'], ['Sus datos son suyos', 'Copias de seguridad automáticas']], 6.3, 2.2, 6.3, { gap: 1.05 })
s.addNotes('La app sale con la marca de CEF: el alumno la instala desde el navegador y le queda el ícono de CEF en el celular. La dirección web la elegimos juntos.')

s = content(NEW, 'Mercado Pago, integrado', 'El alumno renueva su plan o paga la cuota del trail desde la app.', false)
phone(s, 'x-buy', 0.9, 2.0, 4.6, 'Renovar el plan y pagar con Mercado Pago')
points(s, [['Paga desde el celular', 'Plan del gimnasio, cuota del trail o combinado'], ['Se carga solo', 'Cuando Mercado Pago aprueba el pago'], ['Sin pasar por la caja', 'Queda registrado aparte del efectivo del día'], ['Comisión de Mercado Pago', 'La habitual, la del gimnasio']], 3.7, 2.2, 6.3, { gap: 1.05 })
chip(s, 'Segunda etapa', 10.45, 2.2, 2.15, C.accent2, { outline: true })
s.addNotes('Mercado Pago va en la segunda etapa, después de multisede y trail. El alumno elige el plan, paga con Mercado Pago y el plan se carga solo cuando se aprueba. La comisión es la de Mercado Pago y la paga el gimnasio, como hoy con cualquier cobro.')

// 14–16. Next steps, price, contact
const NEXT = 'Cómo seguimos'
pres.addSection({ title: NEXT })
s = content(NEXT, 'Cómo seguimos', 'Plazos contados desde el pago de la implementación.')
// Week ruler: 10 weeks, one segment per stage
const WEEK = 11.9 / 10
const stages = [
  [1, 4, 'Semanas 1 a 4', 'Implementación', 'Configuramos sedes, trail, planes, precios, roles y su marca. Cargamos sus rutinas y ejercicios para que los profes planifiquen desde el primer día.', C.accent1],
  [5, 6, 'Semanas 5 y 6', 'Puesta a punto', 'Los alumnos se registran solos desde el celular y quedan en su sede o en el trail con el plan que pagan. Capacitamos y ajustamos.', C.accent1],
  [7, 10, 'Semanas 7 a 10', 'Mercado Pago', 'Lo probamos primero en BMC, que ya usa la app todos los días, y lo activamos en CEF para planes y cuotas.', C.accent2],
]
for (let w = 1; w <= 10; w++) {
  s.addText(String(w), { x: 0.7 + (w - 1) * WEEK, y: 2.0, w: WEEK, h: 0.3, fontSize: 11, color: C.background2, align: 'center', margin: 0, isTextBox: true })
}
stages.forEach(([from, to, , , , color], i) => {
  const x = 0.7 + (from - 1) * WEEK + 0.04
  const w = (to - from + 1) * WEEK - 0.08
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 2.35, w, h: 0.22, rectRadius: 0.11, fill: i === 1 ? { color: C.text1 } : { color }, line: { color, width: 1.5 } })
})
stages.forEach(([, , when, what, detail, color], i) => {
  const x = 0.7 + i * 4.05
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 2.9, w: 3.8, h: 2.7, rectRadius: 0.15, fill: { color: C.text2 }, line: { color: C.accent5, width: 1 } })
  s.addText(when.toUpperCase(), { x: x + 0.35, y: 3.15, w: 3.1, h: 0.3, fontSize: 12, bold: true, charSpacing: 2, color, margin: 0, isTextBox: true })
  s.addText(what, { x: x + 0.35, y: 3.5, w: 3.1, h: 0.5, fontSize: 22, bold: true, color: C.background1, margin: 0, isTextBox: true })
  s.addText(detail, { x: x + 0.35, y: 4.1, w: 3.15, h: 1.5, fontSize: 14, color: C.background2, valign: 'top', margin: 0, isTextBox: true })
})
s.addText('Para usarla en enero, conviene empezar en diciembre. Soporte directo por WhatsApp.', { x: 0.7, y: 5.95, w: 10.4, h: 0.4, fontSize: 15, color: C.background1, margin: 0, isTextBox: true })
s.addNotes('Desde el pago de la implementación: semanas 1 a 4, configuración y carga de sus rutinas y ejercicios (los alumnos no se pasan: se registran solos); semanas 5 y 6, arrancan y ajustamos con ellos; semanas 7 a 10, Mercado Pago, que probamos primero en BMC. Son plazos estimados: si hace falta, se corrigen acá antes de la reunión.')

s = content(NEXT, 'Inversión', 'Todo incluido: las dos sedes, CEF Trail, Mercado Pago, actualizaciones y soporte.')
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.7, y: 2.3, w: 5.6, h: 3.7, rectRadius: 0.15, fill: { color: C.text2 }, line: { color: C.accent1, width: 2 } })
eyebrow(s, 'CLIENTE FUNDADOR', 1.05, 2.6)
s.addText('$ 120.000', { x: 1.05, y: 3.05, w: 5.0, h: 1.0, fontSize: 54, bold: true, color: C.accent1, margin: 0, isTextBox: true })
s.addText('por mes', { x: 1.05, y: 4.05, w: 5.0, h: 0.4, fontSize: 18, color: C.background1, margin: 0, isTextBox: true })
s.addText('Precio de lista: $ 140.000 por mes. Fijo por 12 meses, con ajuste trimestral por IPC.', { x: 1.05, y: 4.65, w: 4.95, h: 0.9, fontSize: 14, color: C.background2, valign: 'top', margin: 0, isTextBox: true })
points(s, [['Implementación: $ 200.000', 'Un solo pago: configuración, sus rutinas, marca y capacitación'], ['Mientras conviven los dos sistemas', '$ 70.000 por mes, lo mismo que pagan hoy'], ['Hoy pagan $ 70.000', 'Por dos apps separadas, sin trail ni planificaciones']], 6.9, 2.4, 5.7, { gap: 1.15 })
s.addNotes('Si no querés mostrar el precio en la reunión, en Google Slides: clic derecho sobre esta diapositiva → «Omitir diapositiva». Lista $140.000; cliente fundador $120.000 fijo 12 meses con ajuste trimestral por IPC. Implementación $200.000 (es lo primero que se puede regalar si negocian). Mientras conviven los dos sistemas, $70.000.')

s = pres.addSlide({ masterName: 'Portada', sectionTitle: NEXT })
eyebrow(s, 'GRACIAS', 0.7, 1.35)
s.addText('Hablemos', { placeholder: 'title' })
const contact = [['WhatsApp', '+54 9 381 652-3198'], ['Email', 'arvoxlabs@gmail.com'], ['Web', 'arvoxlabs.com.ar'], ['Instagram', '@arvoxlabs']]
contact.forEach(([k, v], i) => {
  s.addText([{ text: k.toUpperCase(), options: { fontSize: 12, bold: true, charSpacing: 2, color: C.background2, breakLine: true } }, { text: v, options: { fontSize: 22, bold: true, color: C.background1 } }], { x: 0.7 + (i % 2) * 4.2, y: 3.4 + Math.floor(i / 2) * 1.1, w: 4.0, h: 0.9, valign: 'top', margin: 0, isTextBox: true })
})
s.addImage({ path: img('assets/arvox-h-neg.png'), x: 0.7, y: 6.65, w: 1.9, h: 1.9 * ARVOX, altText: 'Arvox Labs' })
s.addImage({ path: img('assets/cef-iso.png'), x: 9.7, y: 2.9, w: 1.5, h: 1.5, altText: 'Logo de CEF Tucumán' })
s.addImage({ path: img('assets/ceftrail-badge.png'), x: 11.35, y: 2.88, w: 1.55 * BADGE, h: 1.55, altText: 'Logo de CEF Trail' })
s.addNotes('Cierre: preguntas, y si les interesa, arrancamos en diciembre con la configuración para que en enero la estén usando.')

pres.writeFile({ fileName: path.join(__dirname, 'CEF-Arvox-Gym.pptx') }).then(async (f) => {
  await applyTheme(f, THEME)
  console.log('written', f)
})
