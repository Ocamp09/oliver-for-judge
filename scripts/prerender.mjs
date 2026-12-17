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

/**
 * Feature flag must mirror src/config/features.js.
 * The events page ships in production builds; it is only hidden when
 * the build is explicitly run with VITE_FEATURE_EVENTS=false in the
 * environment (process env wins over the .env files in Vite, so both
 * the bundle and this script agree).
 */
const EVENTS_ENABLED = process.env.VITE_FEATURE_EVENTS !== 'false'

const ROUTES = ['/', ...(EVENTS_ENABLED ? ['/events'] : []), '/privacy']
const DIST = path.resolve('dist')
const PORT = 4567

const MIME = {
  '.html': 'text/html; charset=utf-8',  '.js': 'text/javascript',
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

  // GitHub Actions Ubuntu runners (and other CI containers) block
  // Chrome's sandbox via AppArmor/unprivileged userns restrictions,
  // so the browser must be launched with --no-sandbox there.
  const isCi = process.env.CI === 'true' || process.env.GITHUB_ACTIONS === 'true'
  const browser = await puppeteer.launch({
    headless: 'new',
    ...(isCi
      ? { args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'] }
      : {}),
  })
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

  await writeSitemap()
}

/**
 * Regenerates dist/sitemap.xml from the active route list so the
 * events page drops out of the sitemap when the feature flag is off.
 */
async function writeSitemap() {
  const entries = [
    { route: '/',  changefreq: 'monthly', priority: '1.0' },
    ...(EVENTS_ENABLED
      ? [{ route: '/events',  changefreq: 'weekly',  priority: '0.8' }]
      : []),
    { route: '/privacy', changefreq: 'yearly', priority: '0.3' },
  ]

  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    entries
      .map(
        ({ route, changefreq, priority }) =>
          `  <url>\n` +
          `    <loc>https://brandonoliverforjudge.com${route === '/' ? '/' : route}</loc>\n` +
          `    <changefreq>${changefreq}</changefreq>\n` +
          `    <priority>${priority}</priority>\n` +
          `  </url>`
      )
      .join('\n') +
    '\n</urlset>\n'

  await writeFile(path.join(DIST, 'sitemap.xml'), xml)
  console.log(`Sitemap written with ${entries.length} URL(s)`)
}

main().catch(err => {
  console.error('Prerendering failed:', err)
  process.exit(1)
})
