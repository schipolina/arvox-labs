// Captures of the real app (fake database bmc_videos) dressed as CEF, for the CEF deck.
import { webkit } from 'playwright-core'
import { readFileSync, mkdirSync } from 'node:fs'
export const BASE = 'http://localhost:5173'
const ISO = 'data:image/png;base64,' + readFileSync(new URL('./assets/cef-iso.png', import.meta.url)).toString('base64')
export const CEF_CSS = `:root{--color-brand:#F8EC04!important;--color-brand-hover:#FFF45A!important;--color-brand-active:#D9CF00!important;--color-on-brand:#111!important;--color-brand-tint:#2A2806!important;--color-brand-ring:rgb(248 236 4 / 55%)!important;--color-chart-income:#D9CF00!important}`
export async function open(outDir) {
  mkdirSync(outDir, { recursive: true })
  const browser = await webkit.launch()
  async function login(email, mobile) {
    const ctx = await browser.newContext(mobile
      ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, hasTouch: true }
      : { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2 })
    await ctx.addInitScript(({ css, iso }) => {
      const apply = () => {
        if (!document.getElementById('cef-brand')) { const s = document.createElement('style'); s.id = 'cef-brand'; s.textContent = css; document.head.appendChild(s) }
        const a = document.querySelector('header a[aria-label="Ir al inicio"]')
        if (a && !a.dataset.cef) { a.dataset.cef = '1'; a.style.textDecoration="none"; a.innerHTML = `<span style="display:flex;align-items:center;gap:10px"><img src="${iso}" style="height:38px;width:38px"><span style="text-decoration:none;font-family:var(--font-display);font-weight:700;font-size:22px;letter-spacing:.04em;color:#F2F2F2">CEF <span style="color:#F8EC04">TUCUMÁN</span></span></span>` }
      }
      new MutationObserver(apply).observe(document, { childList: true, subtree: true }); document.addEventListener('DOMContentLoaded', apply)
    }, { css: CEF_CSS, iso: ISO })
    const page = await ctx.newPage()
    await page.goto(`${BASE}/login`); await page.getByLabel('Email').waitFor()
    await page.getByLabel('Email').fill(email)
    await page.getByLabel('Contraseña', { exact: true }).fill('demo-bmc-123')
    await page.getByRole('button', { name: 'Entrar' }).click()
    await page.waitForURL((u) => !u.pathname.startsWith('/login')); await page.waitForTimeout(1200)
    for (const name of ['Ahora no', 'Saltar', 'Cerrar']) { try { await page.getByRole('button', { name }).click({ timeout: 600 }) } catch {} }
    return page
  }
  async function shot(page, name, { wait = 1000, full = false } = {}) {
    await page.waitForTimeout(wait)
    await page.screenshot({ path: `${outDir}/${name}.png`, fullPage: full })
  }
  return { browser, login, shot }
}
