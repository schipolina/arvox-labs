// Screens of the real app for the generic Arvox Gym deck: node capture.mjs → capturas/
// Needs the local app running on the FAKE database bmc_videos (never the local bmc database):
// Django on :8000 with DATABASE_URL=.../bmc_videos and Vite on :5173.
// Screens keep the app's look as BMC uses it; the "brand-*" ones recolor it as "Tu gimnasio".
import { webkit } from 'playwright-core'
import { mkdirSync } from 'node:fs'

const BASE = 'http://localhost:5173'
// WEB=1: every screen with a neutral header ("TU GIMNASIO", app green) into web/, for arvoxlabs.com.ar/gym
const WEB = !!process.env.WEB
const OUT = WEB ? 'web' : 'capturas'
const NEUTRAL = ['web', '#A6CE38', '#B9DB5E', '#8DB02A', '#111', '#1F2A0A']
mkdirSync(OUT, { recursive: true })

// Alternative brands for the "con tu marca" slide: [file, main color, hover, active, text on it, tint]
const BRANDS = [
  ['brand-orange', '#FF7A1A', '#FF9447', '#E0640A', '#111', '#2E1A08'],
  ['brand-blue', '#3D8BFF', '#6AA6FF', '#2470E0', '#fff', '#0E1E36'],
]
const brandCss = ([, c, h, a, on, tint]) =>
  `:root{--color-brand:${c}!important;--color-brand-hover:${h}!important;--color-brand-active:${a}!important;--color-on-brand:${on}!important;--color-brand-tint:${tint}!important;--color-brand-ring:${c}88!important;--color-chart-income:${a}!important}`

const browser = await webkit.launch()

async function login(email, mobile, brand = WEB ? NEUTRAL : undefined) {
  const ctx = await browser.newContext(
    mobile
      ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, hasTouch: true }
      : { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2 },
  )
  if (brand) {
    await ctx.addInitScript(({ css, color }) => {
      const apply = () => {
        if (!document.getElementById('demo-brand')) {
          const s = document.createElement('style'); s.id = 'demo-brand'; s.textContent = css; document.head.appendChild(s)
        }
        const a = document.querySelector('header a[aria-label="Ir al inicio"]')
        if (a && !a.dataset.demo) {
          a.dataset.demo = '1'; a.style.textDecoration = 'none'
          a.innerHTML = `<span style="display:flex;align-items:center;gap:10px"><span style="width:36px;height:36px;border-radius:50%;background:${color};display:inline-block"></span><span style="font-family:var(--font-display);font-weight:700;font-size:22px;letter-spacing:.04em;color:#F2F2F2">TU <span style="color:${color}">GIMNASIO</span></span></span>`
        }
      }
      new MutationObserver(apply).observe(document, { childList: true, subtree: true })
      document.addEventListener('DOMContentLoaded', apply)
    }, { css: brandCss(brand), color: brand[1] })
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
async function shot(page, name, wait = 1000) {
  await page.waitForTimeout(wait)
  await page.screenshot({ path: `${OUT}/${name}.png` })
}

// --- Member (phone)
const MEMBER = 'video018@example.com'
const m = await login(MEMBER, true)
await m.goto(BASE + '/book'); await shot(m, 'm-book')
// Book tomorrow's 18:00 so the home screen shows a next class (fake database; skipped if already booked)
try {
  await m.getByRole('button', { name: /^viernes/ }).first().click({ timeout: 2000 }); await m.waitForTimeout(800)
  await m.getByRole('button', { name: /^18:00/ }).first().click({ timeout: 2000 })
  await m.getByRole('button', { name: 'Confirmar reserva' }).click({ timeout: 2000 }); await m.waitForTimeout(1200)
} catch {}
await m.goto(BASE + '/home'); await shot(m, 'm-home')
await m.evaluate(() => {
  const t = [...document.querySelectorAll('main h2')].find((e) => e.textContent.includes('Entrenamiento'))
  if (t) window.scrollTo(0, t.getBoundingClientRect().top + window.scrollY - 90)
})
await shot(m, 'm-home2')
await m.goto(BASE + '/my-training'); await shot(m, 'm-training')
await m.goto(BASE + '/my-plan'); await shot(m, 'm-plan')
await m.goto(BASE + '/ranking'); await m.waitForTimeout(800)
await m.getByRole('button', { name: '‹' }).first().click().catch(() => m.locator('main button').nth(2).click()) // last month: a fuller ranking
await shot(m, 'm-ranking')

// Same home screen with other brands
for (const brand of BRANDS) {
  const b = await login(MEMBER, true, brand)
  await b.goto(BASE + '/home'); await shot(b, `m-${brand[0]}`)
}

// --- Front desk and owner (laptop and phone)
const d = await login('admin@example.com', false)
await d.goto(BASE + '/cash'); await d.waitForTimeout(1200)
if (await d.getByRole('button', { name: 'Abrir caja' }).count()) {
  await d.getByLabel('Efectivo inicial').fill('150000')
  await d.getByRole('button', { name: 'Abrir caja' }).click(); await d.waitForTimeout(1500)
}

const a = await login('admin@example.com', true)
await a.goto(BASE + '/cash'); await a.waitForTimeout(1200)
await a.getByRole('button', { name: 'Vender plan' }).click(); await a.waitForTimeout(800)
await a.getByLabel('Alumno').fill('Sofía'); await a.waitForTimeout(1200)
await a.locator('ul li button').first().click(); await a.waitForTimeout(800)
const sel = a.getByLabel('Plan', { exact: true })
const label = (await sel.locator('option').allTextContents()).find((o) => o.startsWith('Plan 12 clases'))
await sel.selectOption({ label })
await a.getByLabel('Forma de pago', { exact: true }).selectOption('transfer'); await a.waitForTimeout(500)
await a.evaluate(() => {
  const h = [...document.querySelectorAll('main h2')].find((e) => e.textContent.includes('Vender plan'))
  window.scrollTo(0, h.getBoundingClientRect().top + window.scrollY - 110)
})
await shot(a, 'm-sell')
// Sell it, and one more in cash, so the register shows movements (fake database)
if (process.env.SELL) {
  await a.locator('form button[type=submit]').first().click(); await a.waitForTimeout(1500)
  await a.getByRole('button', { name: 'Vender plan' }).click(); await a.waitForTimeout(800)
  await a.getByLabel('Alumno').fill('Lucas'); await a.waitForTimeout(1200)
  await a.locator('ul li button').first().click(); await a.waitForTimeout(800)
  const l8 = (await sel.locator('option').allTextContents()).find((o) => o.startsWith('Plan 8 clases'))
  await sel.selectOption({ label: l8 })
  await a.getByLabel('Forma de pago', { exact: true }).selectOption('cash'); await a.waitForTimeout(500)
  await a.locator('form button[type=submit]').first().click(); await a.waitForTimeout(1500)
}
await d.reload(); await shot(d, 'd-cash', 1500)

await d.goto(BASE + '/dashboard'); await d.waitForTimeout(1800)
await d.evaluate(() => {
  const h = [...document.querySelectorAll('main h2')].find((e) => /Dinero|mes/i.test(e.textContent) && !/Hoy/.test(e.textContent))
  h?.scrollIntoView()
})
await shot(d, 'd-dashboard-money', 1200)
await d.goto(BASE + '/weekly-report'); await d.waitForTimeout(1800)
await d.evaluate(() => {
  ;[...document.querySelectorAll('main *')].find((e) => e.children.length === 0 && e.textContent.startsWith('Datos parciales'))?.closest('[role=status], div')?.remove()
})
await shot(d, 'd-weekly')

// --- Trainer (laptop)
const t = await login('trainer@example.com', false)
await t.goto(BASE + '/programs'); await shot(t, 'd-programs', 1500)

await browser.close()
console.log('ok')
