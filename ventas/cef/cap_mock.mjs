// Mock-ups of what is still to build for CEF (multisite, trail, Mercado Pago), drawn over real
// screens of the app: same components and styles, with the new parts added in the page. node cap_mock.mjs
import { BASE, open } from './capture.mjs'
import { readFileSync } from 'node:fs'
const { browser, login, shot } = await open('capturas')

// Helpers injected into the page: a card like the app's, and a segmented control like "Mes | Año".
const HELPERS = () => {
  window.cardClass = () => [...document.querySelectorAll('[class*="_card_"]')][0]?.className || ''
  window.card = (html, extra = '') => {
    const d = document.createElement('div'); d.className = window.cardClass(); d.innerHTML = html
    if (extra) d.style.cssText = extra
    return d
  }
  window.segmented = (items, active, accent = 'var(--color-brand)') => {
    const d = document.createElement('div')
    d.style.cssText = 'display:flex;gap:4px;padding:4px;border:1px solid var(--color-border-strong);border-radius:12px;background:var(--color-surface);margin:16px 0'
    d.innerHTML = items.map((t, i) => `<span style="flex:1;text-align:center;padding:10px 14px;border-radius:9px;white-space:nowrap;font-weight:${i === active ? 700 : 500};${i === active ? `background:${accent};color:#111` : 'color:var(--color-text)'}">${t}</span>`).join('')
    return d
  }
  window.byText = (sel, text) => [...document.querySelectorAll(sel)].find((e) => e.textContent.trim().startsWith(text))
}
const ORANGE = '#F38023'
const MP = '#009EE3'
// Mercado Pago mark (Simple Icons), white on the button
const MP_ICON = readFileSync(new URL('./assets/mercadopago.svg', import.meta.url), 'utf8').replace('<svg ', '<svg fill="#fff" width="30" height="30" style="flex:none" ')
const mpButton = (label) => `<div style="margin-top:18px;padding:12px 14px;border-radius:12px;background:${MP};color:#fff;display:flex;align-items:center;justify-content:center;gap:10px;font-weight:700;font-size:18px">${MP_ICON}<span>${label}</span></div>`

// --- Member: choose the site when booking
const m = await login('video018@example.com', true)
await m.goto(BASE + '/book'); await m.waitForTimeout(1200); await m.evaluate(HELPERS)
await m.evaluate(() => {
  const p = window.byText('main p', 'Los turnos de cada semana')
  const label = document.createElement('p'); label.textContent = 'Sede'; label.style.cssText = 'margin:20px 0 0;font-weight:500'
  p.after(label); label.after(window.segmented(['Barrio Norte', 'Yerba Buena'], 1))
})
await shot(m, 'x-book-sede')

// --- Member: a multisite plan plus the trail fee
await m.goto(BASE + '/my-plan'); await m.waitForTimeout(1200); await m.evaluate(HELPERS)
await m.evaluate(({ ORANGE }) => {
  const name = window.byText('main strong, main p, main h3, main span', 'Plan 12 clases')
  name.innerHTML = 'Plan 12 clases · <span style="color:var(--color-brand)">Multisede</span>'
  const left = window.byText('main p, main span, main div', 'Quedan')
  if (left) left.insertAdjacentHTML('afterend', '<p style="margin-top:6px;color:var(--color-text-muted)">Barrio Norte y Yerba Buena</p>')
  const first = document.querySelector('main [class*="_card_"]')
  first.after(window.card(`
    <div style="display:flex;align-items:center;justify-content:space-between;gap:12px">
      <h2 style="font-size:var(--font-size-lg)">CEF Trail</h2>
      <span style="padding:2px 12px;border-radius:999px;background:${ORANGE};color:#111;font-weight:700;font-size:14px">Al día</span>
    </div>
    <p style="margin-top:10px">Cuota de diciembre pagada.</p>
    <p style="margin-top:4px;color:var(--color-text-muted)">La próxima vence el 10/01/2027.</p>`, 'margin-top:16px'))
}, { ORANGE })
await shot(m, 'x-plan-multi')

// --- Member: buy or renew from the app with Mercado Pago
await m.goto(BASE + '/my-plan'); await m.waitForTimeout(1200); await m.evaluate(HELPERS)
await m.evaluate(({ btn }) => {
  const first = document.querySelector('main [class*="_card_"]')
  const plans = [['Plan 12 clases · Multisede', '$ 52.000', true], ['Plan 12 clases · Barrio Norte', '$ 45.000', false], ['Plan 12 clases + CEF Trail', '$ 68.000', false]]
  first.before(window.card(`
    <h2 style="font-size:var(--font-size-lg)">Renovar tu plan</h2>
    <p style="margin-top:6px;color:var(--color-text-muted)">Se carga solo cuando se aprueba el pago.</p>
    <div style="display:flex;flex-direction:column;gap:10px;margin-top:16px">
      ${plans.map(([n, p, on]) => `<div style="display:flex;justify-content:space-between;align-items:center;padding:14px;border-radius:12px;border:${on ? '2px solid var(--color-brand)' : '1px solid var(--color-border-strong)'};background:${on ? 'var(--color-brand-tint)' : 'transparent'}"><span style="font-weight:${on ? 700 : 500}">${n}</span><strong>${p}</strong></div>`).join('')}
    </div>
    ${btn}`, 'margin-bottom:16px'))
  window.scrollTo(0, 0)
}, { btn: mpButton('Pagar con Mercado Pago') })
await shot(m, 'x-buy')

// --- Trail runner: fee status (paid / in grace)
async function runner(name, status) {
  const r = await login('video018@example.com', true)
  await r.goto(BASE + '/home'); await r.waitForTimeout(1200); await r.evaluate(HELPERS)
  await r.evaluate(({ status, ORANGE, btn }) => {
    const cls = window.cardClass(); window.cardClass = () => cls
    const st = document.createElement('style')
    st.textContent = 'nav[aria-label="Menú principal"] a:not(:first-child):not(:nth-child(4)){display:none!important}'
    document.head.append(st)
    const main = document.querySelector('main'); const h1 = main.querySelector('h1').outerHTML
    const ok = status === 'ok'
    const badge = ok ? `<span style="padding:2px 12px;border-radius:999px;background:${ORANGE};color:#111;font-weight:700;font-size:14px">Al día</span>`
      : `<span style="padding:2px 12px;border-radius:999px;border:1px solid ${ORANGE};color:${ORANGE};font-weight:700;font-size:14px">En gracia</span>`
    main.innerHTML = h1
    main.append(window.card(`
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px">
        <h2 style="font-size:var(--font-size-lg)">CEF Trail</h2>${badge}
      </div>
      ${ok ? `<p style="margin-top:14px;font-size:28px;font-weight:800;color:${ORANGE}">Hasta el 10/01</p><p style="margin-top:6px;color:var(--color-text-muted)">Cuota de diciembre pagada el 03/12 por Mercado Pago.</p>`
        : `<p style="margin-top:14px;font-size:28px;font-weight:800;color:${ORANGE}">Venció el 10/12</p><p style="margin-top:6px;color:var(--color-text-muted)">Seguís con acceso hasta el 15/12. Pagá la cuota para no perderlo.</p>
           ${btn}`}`, 'margin-top:24px'))
    main.append(window.card(`
      <h2 style="font-size:var(--font-size-lg)">Tu entrenamiento</h2>
      <p style="margin-top:10px;color:var(--color-text-muted)">Tu plan de carreras sigue en TrainingPeaks, como hasta ahora.</p>
      <p style="margin-top:12px"><a href="#">WhatsApp de CEF Trail</a></p>`, 'margin-top:16px'))
  }, { status, ORANGE, btn: mpButton('Pagar cuota · $ 25.000') })
  await shot(r, name)
}
await runner('x-trail-ok', 'ok')
await runner('x-trail-due', 'due')

// --- Owner (laptop): everything together, by unit
const d = await login('admin@example.com', false)
async function partnerDashboard(file, who, initials, tabs, units, totalLabel) {
  await d.goto(BASE + '/dashboard'); await d.waitForTimeout(1800); await d.evaluate(HELPERS)
  await d.evaluate(({ ORANGE, who, initials, tabs, units, totalLabel }) => {
    const prof = document.querySelector('header a[href="/profile"]')
    if (prof) prof.querySelectorAll('span').forEach((e) => { if (e.textContent.trim() === 'Laura') e.textContent = who; if (e.textContent.trim() === 'LG') e.textContent = initials })
    const sub = window.byText('main p', 'Del ')
    const seg = window.segmented(tabs, 0); seg.style.maxWidth = tabs.length > 3 ? '720px' : '540px'
    sub.after(seg)
    const max = 1840000; const fmt = (n) => '$ ' + n.toLocaleString('es-AR')
    const col = (u) => (u === 'CEF Trail' ? ORANGE : 'var(--color-chart-income)')
    const total = units.reduce((a, [, v]) => a + v, 0)
    const c = window.card(`
      <h2 style="font-size:var(--font-size-lg)">Ingresos del mes por unidad</h2>
      <div style="display:flex;flex-direction:column;gap:14px;margin-top:18px">
        ${units.map(([u, v]) => `<div style="display:grid;grid-template-columns:160px 1fr 140px;align-items:center;gap:16px"><span>${u}</span><span style="height:10px;border-radius:5px;background:var(--color-surface-raised)"><span style="display:block;height:100%;width:${(v / max) * 100}%;border-radius:5px;background:${col(u)}"></span></span><span style="text-align:right">${fmt(v)}</span></div>`).join('')}
        <div style="display:grid;grid-template-columns:160px 1fr 140px;gap:16px;padding-top:12px;border-top:1px solid var(--color-border)"><strong>${totalLabel}</strong><span></span><strong style="text-align:right">${fmt(total)}</strong></div>
      </div>`, 'margin:8px 0 24px')
    const hoy = window.byText('main h2', 'Hoy'); hoy.before(c)
  }, { ORANGE, who, initials, tabs, units, totalLabel })
  await shot(d, file)
}
const UNITS = [['Barrio Norte', 1840000], ['Yerba Buena', 1296000], ['CEF Trail', 1150000]]
await partnerDashboard('y-dashboard-units', 'Socio A', 'SA', ['Todo CEF', 'Barrio Norte', 'Yerba Buena', 'CEF Trail'], UNITS, 'Total CEF')
await partnerDashboard('y-dashboard-b', 'Socio B', 'SB', ['Mis unidades', 'Yerba Buena', 'CEF Trail'], UNITS.slice(1), 'Total de tus unidades')

// --- Owner (laptop): monthly settlement between units and partners
await d.goto(BASE + '/dashboard'); await d.waitForTimeout(1500); await d.evaluate(HELPERS)
await d.evaluate(({ ORANGE }) => {
  const cls = window.cardClass(); window.cardClass = () => cls
  document.querySelectorAll('header a[href="/profile"] span').forEach((e) => { if (e.textContent.trim() === 'Laura') e.textContent = 'Socio A'; if (e.textContent.trim() === 'LG') e.textContent = 'SA' })
  const main = document.querySelector('main'); const h1 = main.querySelector('h1')
  h1.textContent = 'Liquidación'; const header = h1.closest('header, div')
  main.innerHTML = ''; main.append(header)
  header.querySelectorAll('p').forEach((p) => (p.textContent = 'Noviembre 2026 · del 10/11 al 9/12'))
  header.querySelectorAll('select, label').forEach((e) => e.remove())
  const fmt = (n) => '$ ' + n.toLocaleString('es-AR')
  const rows = [['Barrio Norte', 1840000, 1010000, 'Confirmada'], ['Yerba Buena', 1296000, 748000, 'Confirmada'], ['CEF Trail', 1150000, 420000, 'Falta confirmar']]
  const th = 'text-align:right;padding:12px 8px;color:var(--color-text-muted);font-weight:500'
  const td = 'text-align:right;padding:14px 8px;border-top:1px solid var(--color-border)'
  main.append(window.card(`
    <h2 style="font-size:var(--font-size-lg)">Por unidad</h2>
    <table style="width:100%;border-collapse:collapse;margin-top:12px">
      <tr><th style="${th};text-align:left">Unidad</th><th style="${th}">Cobrado</th><th style="${th}">Gastos</th><th style="${th}">Resultado</th><th style="${th}">Estado</th></tr>
      ${rows.map(([u, a, g, s]) => `<tr><td style="${td};text-align:left">${u}</td><td style="${td}">${fmt(a)}</td><td style="${td}">${fmt(g)}</td><td style="${td};font-weight:700">${fmt(a - g)}</td><td style="${td}"><span style="padding:2px 10px;border-radius:999px;font-size:14px;${s === 'Confirmada' ? 'background:var(--color-brand-tint);color:var(--color-brand)' : `border:1px solid ${ORANGE};color:${ORANGE}`}">${s}</span></td></tr>`).join('')}
    </table>`, 'margin-top:24px'))
  main.append(window.card(`
    <h2 style="font-size:var(--font-size-lg)">Reparto entre socios</h2>
    <p style="margin-top:6px;color:var(--color-text-muted)">Según el porcentaje de cada socio en cada unidad. El mes se cierra cuando confirman todas.</p>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:18px">
      ${[['Socio A', 1328000], ['Socio B', 780000]].map(([n, v]) => `<div style="padding:16px;border-radius:12px;background:var(--color-surface-raised)"><p style="color:var(--color-text-muted)">${n}</p><p style="font-size:26px;font-weight:800;margin-top:4px">${fmt(v)}</p></div>`).join('')}
    </div>`, 'margin-top:16px'))
}, { ORANGE })
await shot(d, 'y-settlement')
await browser.close()
