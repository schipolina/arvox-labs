import { webkit } from 'playwright-core'
import { readFileSync } from 'node:fs'
const [src, out, width] = process.argv.slice(2)
const b = await webkit.launch(); const p = await b.newPage({ deviceScaleFactor: 1 })
const svg = readFileSync(src, 'utf8')
await p.setContent(`<html><body style="margin:0;background:transparent"><div id=w style="width:${width}px">${svg.replace(/<svg/, '<svg style="width:100%;height:auto;display:block"')}</div></body></html>`)
await p.locator('#w').screenshot({ path: out, omitBackground: true }); await b.close()
