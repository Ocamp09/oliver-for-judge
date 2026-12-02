# Deployment Guide - GitHub Pages

This guide shows you how to deploy the campaign website to GitHub Pages.

## Option 1: Manual Deployment (Simplest)

### Step 1: Build the Site
```bash
npm run build
```

This creates a `dist/` folder with your production-ready website.

### Step 2: Push to GitHub
```bash
git add .
git commit -m "Build for deployment"
git push origin main
```

### Step 3: Deploy dist/ Folder
You have two choices:

**A) Use gh-pages branch (Recommended)**
```bash
# Install gh-pages tool
npm install -D gh-pages

# Add deploy script to package.json "scripts":
# "deploy": "gh-pages -d dist"

# Deploy
npm run deploy
```

**B) Manual branch push**
```bash
# Create gh-pages branch with just the dist folder
git subtree push --prefix dist origin gh-pages
```

### Step 4: Enable GitHub Pages
1. Go to your repository on GitHub
2. Click **Settings** > **Pages**
3. Under "Source", select **Deploy from a branch**
4. Branch: **gh-pages** / folder: **/ (root)**
5. Click **Save**

Your site will be live at: `https://[username].github.io/oliver-for-judge/`

---

## Option 2: GitHub Actions (Automated)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      - run: npm ci
      - run: npm run build
      - uses: actions/configure-pages@v4
      - uses: actions/upload-pages-artifact@v3
        with:
          path: './dist'
  
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

Then enable GitHub Pages:
1. Go to **Settings** > **Pages**
2. Source: **GitHub Actions**

Now every push to `main` automatically deploys!

---

## Option 3: Using npm gh-pages Package

### Setup
```bash
npm install -D gh-pages
```

Add to `package.json` scripts:
```json
{
  "scripts": {
    "deploy": "npm run build && gh-pages -d dist"
  }
}
```

### Deploy
```bash
npm run deploy
```

This builds and deploys in one command!

---

## Verifying Deployment

After deployment, your site will be at:
```
https://[your-username].github.io/oliver-for-judge/
```

**Things to check:**
- ✅ Logo and headshot images load
- ✅ Navigation works (About, Volunteer, Donate sections)
- ✅ Privacy page loads
- ✅ Volunteer form submits and sends email
- ✅ All social media links work
- ✅ Site is mobile responsive

## Troubleshooting

### Images not loading?
- Vite base path is set to `/oliver-for-judge` in `vite.config.js`
- Images are imported from `src/assets/` and bundled automatically

### Form not submitting?
- Check browser console for errors
- Verify Web3Forms key is in `Volunteer.jsx`
- Test locally first with `npm run dev`

### 404 on page refresh?
- GitHub Pages doesn't support client-side routing by default. This project includes `public/404.html` to send missing routes back to the app root, and `src/main.jsx` restores the requested path before React Router starts.
- After building, confirm `dist/404.html` exists. Deploy the build, then test direct refreshes on `/privacy` and `/events`.

### Custom Domain
This repository deploys through `.github/workflows/deploy.yml` using GitHub Actions. For this publishing method, GitHub ignores `CNAME` files in the build artifact; configure the domain in GitHub Pages settings instead.

1. In your GitHub account settings, verify `brandonoliverforjudge.com` under **Pages > Add a domain**. Add the TXT record GitHub provides to Cloudflare and keep it there.
2. In this repository, open **Settings > Pages**, confirm the source is **GitHub Actions**, and set the custom domain to `brandonoliverforjudge.com`.
3. In Cloudflare, open the domain's **DNS > Records** and add these records. Set them to **DNS only** (gray cloud) while GitHub verifies the domain and provisions HTTPS:

   | Type | Name | Content |
   | --- | --- | --- |
   | A | `@` | `185.199.108.153` |
   | A | `@` | `185.199.109.153` |
   | A | `@` | `185.199.110.153` |
   | A | `@` | `185.199.111.153` |
   | CNAME | `www` | `ocamp09.github.io` |

   Optionally, add GitHub's four IPv6 `AAAA` records for `@`: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, and `2606:50c0:8003::153`.

4. Remove conflicting records for `@` or `www` only. Keep existing mail-related MX/TXT records, including SPF and DKIM records.
5. Wait for DNS to propagate, then enable **Enforce HTTPS** under **Settings > Pages** once GitHub makes it available.

GitHub Pages redirects between the apex domain and `www` when both are configured. The site build uses `/` as its base path so assets and routes resolve at the custom domain root. DNS changes can take up to 24 hours to propagate.

## Search Engine Indexing

The site publishes `robots.txt` and `sitemap.xml` from the `public/` directory. After deploying:

1. Verify the domain property for `brandonoliverforjudge.com` in Google Search Console using the DNS TXT record Google provides.
2. Submit `https://brandonoliverforjudge.com/sitemap.xml` in Search Console.
3. Use URL Inspection to request indexing of the homepage and check for crawl or canonicalization issues.

The sitemap lists the homepage, `/events`, and `/privacy`. `/events` is worth indexing even while empty of events, because it carries the event-updates sign-up form. Add future pages (e.g., a standalone About page, endorsements, press) once they have substantive content and route-specific metadata (see `src/hooks/useSeo.js`).

## Prerendering

`npm run build` runs `scripts/prerender.mjs` (via the `postbuild` hook), which serves `dist/` locally and uses Puppeteer to render `/`, `/events`, and `/privacy` to static HTML. This is what lets search engines and link previews see the full content and per-route titles, descriptions, and canonicals, even though the site is a React SPA.

Notes:

- Puppeteer (and its Chromium download) is a devDependency; CI installs it automatically with `npm ci`. If the CI cache omits `~/.cache/puppeteer`, the first install just takes a bit longer.
- When adding a new route, add it to `ROUTES` in `scripts/prerender.mjs` and to `public/sitemap.xml`.
- `public/404.html` is still shipped for unknown deep links, but the prerendered routes now exist as real files, so `/events` and `/privacy` are served directly with full HTML.

---

## Quick Deploy Checklist

- [ ] Update social media URLs in `Footer.jsx`
- [ ] Test volunteer form locally
- [ ] Run `npm run build` successfully
- [ ] Commit and push to GitHub
- [ ] Deploy using one of the options above
- [ ] Enable GitHub Pages in repository settings
- [ ] Test live site at github.io URL
- [ ] Submit test volunteer form
- [ ] Check email arrives at `elect@brandonoliverforjudge.com`

---

**Need help?** Check the [GitHub Pages documentation](https://docs.github.com/en/pages)
