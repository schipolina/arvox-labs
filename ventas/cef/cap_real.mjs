// Real screens of the app (fake database bmc_videos), dressed as CEF. node cap_real.mjs
import { BASE, open } from './capture.mjs'
const { browser, login, shot } = await open('capturas')
const text = async (p) => (await p.locator('main').innerText()).replace(/\n+/g, ' | ').slice(0, 300)

// --- Member (phone)
const m = await login('video018@example.com', true)
await m.goto(BASE + '/home'); await m.waitForTimeout(1200)
await m.evaluate(() => {
  const h = [...document.querySelectorAll('main h2')].find((e) => e.textContent.includes('Compartí tu foto'))
  h?.closest('section, article, div[class]')?.remove()
  const t = [...document.querySelectorAll('main h2')].find((e) => e.textContent.includes('Entrenamiento'))
  window.scrollTo(0, t.getBoundingClientRect().top + window.scrollY - 90)
})
await shot(m, 'm-home2')
await m.goto(BASE + '/my-plan'); await shot(m, 'm-plan')
await m.goto(BASE + '/ranking'); await m.waitForTimeout(800)
await m.getByRole('button', { name: '‹' }).first().click().catch(async () => { await m.locator('main button').nth(2).click() })
await shot(m, 'm-ranking')
await m.goto(BASE + '/my-training'); await shot(m, 'm-training')

// --- Front desk: open today's register (laptop), sell two plans (phone)
const d = await login('admin@example.com', false)
await d.goto(BASE + '/cash'); await d.waitForTimeout(1200)
if (await d.getByRole('button', { name: 'Abrir caja' }).count()) {
  await d.getByLabel('Efectivo inicial').fill('150000')
  await d.getByRole('button', { name: 'Abrir caja' }).click(); await d.waitForTimeout(1500)
}
const a = await login('admin@example.com', true)
async function sell(name, plan, method) {
  await a.goto(BASE + '/cash'); await a.waitForTimeout(1200)
  await a.getByRole('button', { name: 'Vender plan' }).click(); await a.waitForTimeout(800)
  await a.getByLabel('Alumno').fill(name); await a.waitForTimeout(1200)
  await a.locator('ul li button').first().click(); await a.waitForTimeout(800)
  const sel = a.getByLabel('Plan', { exact: true })
  const label = (await sel.locator('option').allTextContents()).find((o) => o.startsWith(plan))
  await sel.selectOption({ label })
  await a.getByLabel('Forma de pago', { exact: true }).selectOption(method); await a.waitForTimeout(500)
}
await sell('Sofía', 'Plan 12 clases', 'transfer')
await a.evaluate(() => { const h = [...document.querySelectorAll('main h2')].find((e) => e.textContent.includes('Vender plan')); window.scrollTo(0, h.getBoundingClientRect().top + window.scrollY - 110) })
await shot(a, 'm-sell')
if (process.env.SELL) {
  await a.locator('form button[type=submit]').first().click(); await a.waitForTimeout(1500)
  await sell('Lucas', 'Plan 8 clases', 'cash')
  await a.locator('form button[type=submit]').first().click(); await a.waitForTimeout(1500)
}

await d.reload(); await shot(d, 'd-cash', { wait: 1500 })
await d.goto(BASE + '/dashboard'); await shot(d, 'd-dashboard', { wait: 1800 })
await d.evaluate(() => { const h = [...document.querySelectorAll('main h2')].find((e) => /Dinero|mes/i.test(e.textContent) && !/Hoy/.test(e.textContent)); h?.scrollIntoView() })
await shot(d, 'd-dashboard-money', { wait: 1200 })
await d.goto(BASE + '/weekly-report'); await d.waitForTimeout(1800)
await d.evaluate(() => { [...document.querySelectorAll('main *')].find((e) => e.children.length === 0 && e.textContent.startsWith('Datos parciales'))?.closest('[role=status], div')?.remove() })
await shot(d, 'd-weekly')
console.log('weekly', await text(d))
await d.goto(BASE + '/members'); await d.waitForTimeout(1200)
await d.locator('main a[href^="/members/"]').nth(3).click(); await shot(d, 'd-member', { wait: 1500 })

// --- Trainer (laptop): programs
const t = await login('trainer@example.com', false)
await t.goto(BASE + '/programs'); await shot(t, 'd-programs', { wait: 1500 })
await t.locator('main a[href^="/programs/member/"]').first().click(); await shot(t, 'd-program-member', { wait: 1500 })
await t.goto(BASE + '/routine-templates'); await shot(t, 'd-templates', { wait: 1500 })
await browser.close()
