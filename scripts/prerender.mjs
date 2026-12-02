/**
 * Post-build prerendering.
 *
 * The site is a client-rendered React SPA, which is bad for search
 * indexing: crawlers that don't execute JavaScript see an empty page.
 * This script starts a static server over dist/, loads each route in a
 * headless browser, waits for the app to mount, and overwrites the
 * route's HTML file with the fully rendered markup. The React bundle
 * still loads and takes over (the root is re-rendered), so interactive
 * behavior is unchanged.
 *
 * Run automatically via `npm run build` (postbuild hook).
 */
import { createServer } from 'node:http'
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import puppeteer from 'puppeteer'

const ROUTES = ['/', '/about', '/events', '/privacy']
const DIST = path.resolve('dist')
const PORT = 4567

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
}

function serveStatic(req, res) {
  const url = decodeURIComponent(req.url.split('?')[0])
  let filePath = path.join(DIST, url === '/' ? 'index.html' : url)

  // SPA fallback: any unknown path without an extension serves index.html
  if (!existsSync(filePath) || (url !== '/' && !path.extname(url))) {
    filePath = path.join(DIST, 'index.html')
  }

  readFile(filePath)
    .then(body => {
      res.writeHead(200, {
        'Content-Type': MIME[path.extname(filePath)] || 'application/octet-stream',
      })
      res.end(body)
    })
    .catch(() => {
      res.writeHead(404)
      res.end('Not found')
    })
}

async function main() {
  const server = createServer(serveStatic)
  await new Promise(resolve => server.listen(PORT, resolve))

  const browser = await puppeteer.launch({ headless: 'new' })
  const page = await browser.newPage()
  page.on('pageerror', err => {
    console.error(`Page error on ${page.url()}:`, err.message)
  })

  for (const route of ROUTES) {
    await page.goto(`http://127.0.0.1:${PORT}${route}`, {
      waitUntil: 'networkidle0',
      timeout: 60000,
    })

    // Wait for React to mount content into the root element.
    await page.waitForSelector('#root > *', { timeout: 30000 })
    // Let route effects (document.title, meta, canonical) settle.
    await new Promise(r => setTimeout(r, 500))

    const html = await page.evaluate(() => {
      const doctype = '<!doctype html>'
      return doctype + document.documentElement.outerHTML
    })

    const outFile =
      route === '/'
        ? path.join(DIST, 'index.html')
        : path.join(DIST, route.replace(/^\//, ''), 'index.html')

    await mkdir(path.dirname(outFile), { recursive: true })
    await writeFile(outFile, html)
    const title = await page.title()
    console.log(`Prerendered ${route} -> ${outFile} (title: ${title})`)
  }

  await browser.close()
  server.close()
}

main().catch(err => {
  console.error('Prerendering failed:', err)
  process.exit(1)
})
