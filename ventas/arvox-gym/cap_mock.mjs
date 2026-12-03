// Mock-ups of the open-access mode ("pase libre", docs/especificacion_pase_libre_borrador.md in the
// app repo), drawn over real screens of the app with its own styles. node cap_mock.mjs → capturas/x-*.png
// Same requirements as capture.mjs: local app on the FAKE database bmc_videos.
import { webkit } from 'playwright-core'
import { mkdirSync } from 'node:fs'

const BASE = 'http://localhost:5173'
// WEB=1: neutral header ("TU GIMNASIO") into web/, for arvoxlabs.com.ar/gym
const WEB = !!process.env.WEB
const OUT = WEB ? 'web' : 'capturas'
mkdirSync(OUT, { recursive: true })
const browser = await webkit.launch()
async function login(email, mobile) {
  const ctx = await browser.newContext(
    mobile
      ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, hasTouch: true }
      : { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2 },
  )
  if (WEB) {
    await ctx.addInitScript(() => {
      const apply = () => {
        const a = document.querySelector('header a[aria-label="Ir al inicio"]')
        if (a && !a.dataset.demo) {
          a.dataset.demo = '1'; a.style.textDecoration = 'none'
          a.innerHTML = '<span style="display:flex;align-items:center;gap:10px"><span style="width:36px;height:36px;border-radius:50%;background:#A6CE38;display:inline-block"></span><span style="font-family:var(--font-display);font-weight:700;font-size:22px;letter-spacing:.04em;color:#F2F2F2">TU <span style="color:#A6CE38">GIMNASIO</span></span></span>'
        }
      }
      new MutationObserver(apply).observe(document, { childList: true, subtree: true })
    })
  }
  const page = await ctx.newPage()
  // Up to three tries: now and then the first login gets a CSRF error
  for (let attempt = 1; ; attempt++) {
    await page.goto(`${BASE}/login`); await page.getByLabel('Email').waitFor(); await page.waitForTimeout(500)
    await page.getByLabel('Email').fill(email)
    await page.getByLabel('Contraseña', { exact: true }).fill('demo-bmc-123')
    await page.getByRole('button', { name: 'Entrar' }).click()
    try { await page.waitForURL((u) => !u.pathname.startsWith('/login'), { timeout: 8000 }); break } catch (e) { if (attempt === 3) throw e }
  }
  await page.waitForTimeout(1200)
  for (const name of ['Ahora no', 'Saltar', 'Cerrar']) { try { await page.getByRole('button', { name }).click({ timeout: 600 }) } catch {} }
  return page
}
const shot = async (page, name) => { await page.waitForTimeout(800); await page.screenshot({ path: `${OUT}/${name}.png` }) }

const HELPERS = () => {
  const cls = [...document.querySelectorAll('[class*="_card_"]')][0]?.className || ''
  window.card = (html, extra = '') => { const d = document.createElement('div'); d.className = cls; d.innerHTML = html; if (extra) d.style.cssText = extra; return d }
  window.badge = (text, color, bg) => `<span style="padding:3px 12px;border-radius:999px;background:${bg};color:${color};font-weight:700;font-size:14px;white-space:nowrap">${text}</span>`
  // Bottom bar of the member: no "Reservar" nor "Reservas" in open-access mode
  const st = document.createElement('style')
  st.textContent = 'nav a[href="/book"], nav a[href="/my-bookings"]{display:none!important}'
  document.head.append(st)
  // A QR-looking square, deterministic
  window.qr = (size) => {
    let seed = 7; const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280)
    const n = 25, c = size / n; let r = ''
    const finder = (x, y) => `<rect x="${x * c}" y="${y * c}" width="${7 * c}" height="${7 * c}" fill="#111"/><rect x="${(x + 1) * c}" y="${(y + 1) * c}" width="${5 * c}" height="${5 * c}" fill="#fff"/><rect x="${(x + 2) * c}" y="${(y + 2) * c}" width="${3 * c}" height="${3 * c}" fill="#111"/>`
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const inFinder = (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9)
      if (!inFinder && rnd() > 0.52) r += `<rect x="${x * c}" y="${y * c}" width="${c}" height="${c}" fill="#111"/>`
    }
    return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="background:#fff;border-radius:8px;padding:10px;box-sizing:content-box">${r}${finder(0, 0)}${finder(n - 7, 0)}${finder(0, n - 7)}</svg>`
  }
}

// --- Member home: the fee instead of the next class
const m = await login('video018@example.com', true)
await m.goto(BASE + '/home'); await m.waitForTimeout(1200); await m.evaluate(HELPERS)
await m.evaluate(() => {
  const next = [...document.querySelectorAll('main h2')].find((h) => h.textContent.includes('Próximo turno'))
  const oldCard = next.closest('[class*="_card_"]')
  oldCard.replaceWith(window.card(`
    <div style="display:flex;align-items:center;justify-content:space-between;gap:12px">
      <h2 style="font-size:var(--font-size-lg)">Tu cuota</h2>${window.badge('Al día', 'var(--color-success)', 'var(--color-success-bg)')}
    </div>
    <p style="margin-top:14px;font-size:28px;font-weight:800;color:var(--color-brand)">Hasta el 10/01</p>
    <p style="margin-top:6px;color:var(--color-text-muted)">Pase libre mensual · pagada el 03/12.</p>
    <div style="margin-top:18px;padding:13px 14px;border-radius:12px;background:var(--color-brand);color:var(--color-on-brand, #111);display:flex;align-items:center;justify-content:center;gap:10px;font-weight:700;font-size:18px">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM20 14v7M14 20h3"/></svg>
      <span>Registrar ingreso</span></div>`))
})
await shot(m, 'x-cuota')

// --- Member: after scanning the QR at the entrance
await m.evaluate(() => {
  const main = document.querySelector('main')
  main.innerHTML = ''
  main.append(window.card(`
    <div style="text-align:center;padding:26px 6px">
      <div style="width:96px;height:96px;margin:0 auto;border-radius:50%;background:var(--color-success-bg);display:flex;align-items:center;justify-content:center">
        <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="var(--color-success)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>
      </div>
      <h1 style="margin-top:22px">¡Hola, Ramiro!</h1>
      <p style="margin-top:6px;color:var(--color-text-muted)">Ingreso registrado a las 18:04.</p>
      <p style="margin-top:18px">${window.badge('Cuota al día hasta el 10/01', 'var(--color-success)', 'var(--color-success-bg)')}</p>
    </div>`, 'margin-top:24px'))
  main.append(window.card(`
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;text-align:center">
      <div><p style="font-size:32px;font-weight:800;color:var(--color-brand)">9</p><p style="color:var(--color-text-muted)">días este mes</p></div>
      <div><p style="font-size:32px;font-weight:800;color:var(--color-brand)">3</p><p style="color:var(--color-text-muted)">semanas seguidas</p></div>
    </div>
    <p style="margin-top:16px;text-align:center"><a href="#">Ver mi rutina de hoy</a></p>`, 'margin-top:16px'))
  window.scrollTo(0, 0)
})
await shot(m, 'x-ingreso')

// --- Front desk (laptop): today's check-ins
const d = await login('admin@example.com', false)
await d.goto(BASE + '/cash'); await d.waitForTimeout(1500); await d.evaluate(HELPERS)
await d.evaluate(() => {
  // Side menu: "Turnos" becomes "Ingresos" (active), "Planes" becomes "Membresías"
  const links = [...document.querySelectorAll('aside a, nav a')]
  const label = (a, from, to) => a.querySelectorAll('span, *').forEach((e) => { if (e.children.length === 0 && e.textContent.trim() === from) e.textContent = to })
  const cash = links.find((a) => a.getAttribute('aria-current') === 'page' || a.className.includes('ctive'))
  const slots = links.find((a) => a.textContent.trim() === 'Turnos')
  if (cash && slots) { const on = cash.className; cash.className = slots.className; slots.className = on; cash.removeAttribute('aria-current'); slots.setAttribute('aria-current', 'page'); label(slots, 'Turnos', 'Ingresos') }
  links.forEach((a) => label(a, 'Planes', 'Membresías'))

  const main = document.querySelector('main')
  main.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:flex-end;gap:16px"><div><h1>Ingresos</h1><p style="margin-top:4px;color:var(--color-text-muted)">Hoy, jueves 03/12 · se actualiza solo</p></div></div>`
  const stats = [['Entraron hoy', '47', 'var(--color-text)'], ['Ahora en el gimnasio', '12', 'var(--color-brand)'], ['Con la cuota vencida', '3', 'var(--color-danger)']]
  const row = document.createElement('div'); row.style.cssText = 'display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:20px'
  stats.forEach(([t, v, c]) => row.append(window.card(`<p style="color:var(--color-text-muted)">${t}</p><p style="font-size:34px;font-weight:800;margin-top:4px;color:${c}">${v}</p>`)))
  main.append(row)
  const ok = window.badge('Al día', 'var(--color-success)', 'var(--color-success-bg)')
  const grace = window.badge('En gracia', 'var(--color-warning)', 'var(--color-warning-bg)')
  const due = window.badge('Vencida', 'var(--color-danger)', 'var(--color-danger-bg)')
  const people = [
    ['18:04', 'RA', 'Ramiro Aguirre', 'Pase libre mensual', ok], ['18:01', 'CM', 'Camila Molina', 'Pase libre trimestral', ok],
    ['17:58', 'FP', 'Facundo Pérez', 'Pase libre mensual', due], ['17:52', 'MA', 'Mateo Acosta', 'Pase libre mensual', ok],
    ['17:47', 'DP', 'Daniela Pérez', 'Pase libre mensual', grace], ['17:40', 'JR', 'Juan Cruz Romero', 'Pase libre anual', ok],
    ['17:36', 'SR', 'Sofía Ríos', 'Pase libre mensual', ok], ['17:31', 'GI', 'Gonzalo Ibáñez', 'Pase libre mensual', ok],
  ]
  const td = 'padding:11px 8px;border-top:1px solid var(--color-border)'
  const list = window.card(`
    <h2 style="font-size:var(--font-size-lg)">Últimos ingresos</h2>
    <table style="width:100%;border-collapse:collapse;margin-top:10px">
      ${people.map(([h, i, n, p, b]) => `<tr><td style="${td};color:var(--color-text-muted);width:60px">${h}</td><td style="${td};width:48px"><span style="display:inline-flex;width:34px;height:34px;border-radius:50%;align-items:center;justify-content:center;background:var(--color-surface-raised);font-weight:700;font-size:13px">${i}</span></td><td style="${td};font-weight:600">${n}</td><td style="${td};color:var(--color-text-muted)">${p}</td><td style="${td};text-align:right">${b}</td></tr>`).join('')}
    </table>`)
  const qr = window.card(`
    <h2 style="font-size:var(--font-size-lg)">QR de la entrada</h2>
    <p style="margin-top:6px;color:var(--color-text-muted)">Imprimilo y pegalo en la puerta: el alumno lo escanea al llegar.</p>
    <div style="display:flex;justify-content:center;margin-top:18px">${window.qr(170)}</div>
    <p style="margin-top:16px;text-align:center"><a href="#">Imprimir</a></p>`)
  const grid = document.createElement('div'); grid.style.cssText = 'display:grid;grid-template-columns:2fr 1fr;gap:16px;margin-top:16px;align-items:start'
  grid.append(list, qr); main.append(grid)
})
await shot(d, 'd-ingresos')
await browser.close()
console.log('ok')
