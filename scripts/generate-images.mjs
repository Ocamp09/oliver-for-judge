/**
 * One-off asset generator: renders the 1200x630 Open Graph image
 * and PNG favicons from the campaign logo using Puppeteer.
 * Run manually: node scripts/generate-images.mjs
 */
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import puppeteer from 'puppeteer'

const PUB = path.resolve('public')

const OG_HTML = `<!doctype html>
<html>
<head><meta charset="utf-8" />
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body { width: 1200px; height: 630px; }
  body {
    font-family: "Segoe UI", Arial, sans-serif;
    background: #00315f;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 60px 90px;
    color: #fff;
  }
  .logo-wrap {
    width: 460px; height: 460px;
    background: #fff;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0;
  }
  .logo-wrap img { width: 92%; height: 92%; object-fit: contain; }
  .text { text-align: left; }
  .name { font-size: 84px; font-weight: 800; letter-spacing: 2px; line-height: 1.05; }
  .office { font-size: 52px; font-weight: 300; letter-spacing: 8px; margin-top: 8px; }
  .rule { width: 160px; height: 4px; background: #c9a227; margin: 30px 0; }
  .sub { font-size: 28px; font-weight: 400; letter-spacing: 1px; opacity: 0.92; line-height: 1.4; white-space: nowrap; }
</style>
</head>
<body>
  <div class="logo-wrap"><img src="logo.svg" /></div>
  <div class="text">
    <div class="name">BRANDON<br/>OLIVER</div>
    <div class="office">FOR JUDGE</div>
    <div class="rule"></div>
    <div class="sub">Elyria Municipal Court &middot; 2027 &nbsp;&nbsp;|&nbsp;&nbsp; Experience &middot; Accountability &middot; Community</div>
  </div>
</body>
</html>`

async function main() {
  const browser = await puppeteer.launch({ headless: 'new' })
  const page = await browser.newPage()

  const logoData = 'data:image/svg+xml;base64,' + (await readFile(path.join(PUB, 'logo.svg'))).toString('base64')
  const iconData = 'data:image/svg+xml;base64,' + (await readFile(path.join(PUB, 'icon_small.svg'))).toString('base64')
  const og = OG_HTML.replace('<img src="logo.svg" />', `<img src="${logoData}" />`)

  // --- Open Graph image (1200x630) ---
  await page.setContent(og, { waitUntil: 'networkidle0' })
  await page.setViewport({ width: 1200, height: 630 })
  await page.evaluate(async () => {
    await document.fonts?.ready
    await new Promise(r => setTimeout(r, 400))
  })
  await page.screenshot({ path: path.join(PUB, 'og-image.jpg'), type: 'jpeg', quality: 90 })
  console.log('Wrote public/og-image.jpg')

  // --- PNG favicons from the square logo mark ---
  for (const size of [512, 192, 180, 32]) {
    const p = await browser.newPage()
    await p.setViewport({ width: size, height: size, deviceScaleFactor: 1 })
    await p.setContent(
      `<!doctype html><html><head><style>
        html,body{margin:0;padding:0;width:${size}px;height:${size}px;overflow:hidden}
        img{width:100%;height:100%;display:block}
      </style></head><body><img src="${iconData}"></body></html>`,
      { waitUntil: 'networkidle0' }
    )
    const name = size === 180 ? 'apple-touch-icon.png' : `favicon-${size}.png`
    await p.screenshot({ path: path.join(PUB, name), type: 'png' })
    console.log(`Wrote public/${name}`)
    await p.close()
  }

  await browser.close()
}

main().catch(err => {
  console.error(err)
  process.exit(1)
})
