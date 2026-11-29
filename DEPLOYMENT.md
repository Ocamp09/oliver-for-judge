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
- GitHub Pages doesn't support client-side routing by default
- Add a `404.html` that redirects to `index.html` (optional)
- Or use hash routing instead of browser routing

### Custom Domain
1. Add a `CNAME` file to `/public` with your domain
2. Configure DNS with your domain provider
3. Enable "Enforce HTTPS" in GitHub Pages settings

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
