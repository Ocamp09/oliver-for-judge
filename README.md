# Brandon Oliver for Judge - Campaign Website

A professional political campaign website for Brandon Oliver's judicial campaign.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📧 Email Configuration

The volunteer form is **already configured** and sending submissions to `elect@brandonoliverforjudge.com` using **Web3Forms**.

✅ Ready to use - no setup required!

**To test:**
```bash
npm run dev
```
Fill out the volunteer form and check your email.

**Why Web3Forms?**
- ✅ Unlimited submissions (no monthly limits)
- ✅ Free forever
- ✅ No dependencies or external libraries
- ✅ Instant email delivery

For more details, see [WEB3FORMS_SETUP.md](./WEB3FORMS_SETUP.md)

## 🎨 Features

### Current Features
- ✅ Hero section with large centered campaign logo
- ✅ About section with tabbed bio content (Experience, Accountability, Community)
- ✅ Professional headshot displayed alongside bio
- ✅ Volunteer sign-up form with validation
- ✅ Email integration ready (Formspree)
- ✅ Donate section with Act Blue link and direct mail info
- ✅ Privacy Policy page
- ✅ Social media links with official icons
- ✅ Responsive design for mobile, tablet, and desktop
- ✅ Dark theme throughout
- ✅ Sticky header with logo and navigation
- ✅ SEO-friendly structure

### TODO Items
- [ ] Update social media URLs and usernames:
  - Facebook: Update URL and username
  - Instagram: Update URL and username  
  - X/Twitter: Update URL and username
  - TikTok: Update URL and username
- [ ] Consider adding press release section

## 📁 Project Structure

```
oliver-for-judge/
├── src/
│   ├── components/
│   │   ├── Header/          # Sticky navigation header
│   │   ├── Hero/            # Hero section with logo
│   │   ├── About/           # Bio with tabs and headshot
│   │   ├── Volunteer/       # Sign-up form
│   │   ├── Donate/          # Donation information
│   │   └── Footer/          # Footer with links and socials
│   ├── pages/
│   │   └── Privacy/         # Privacy policy page
│   ├── assets/
│   │   ├── logo.jpeg        # Campaign logo
│   │   └── headshot.jpg     # Professional headshot
│   ├── App.jsx              # Main app with routing
│   ├── index.css            # Global styles and theme
│   └── main.jsx             # Entry point
├── FORMSPREE_SETUP.md       # Email setup instructions
└── package.json
```

## 🎨 Design System

### Colors
- Background: `#0d0f14`
- Surface: `#13161e`
- Elevated: `#1a1d27`
- Gold (Primary): `#c9a84c`
- Gold Light: `#e5c97e`
- Text: `#9ca3af`
- Headings: `#f1f5f9`

### Typography
- Font Family: Segoe UI, system-ui, Roboto, sans-serif
- Base Size: 17px
- Line Height: 1.65

## 🔧 Key Technologies

- **React 18** - UI framework
- **React Router** - Client-side routing
- **Vite** - Build tool and dev server
- **Web3Forms** - Form backend for unlimited email submissions
- **React Icons** - Official social media icons

## 📝 Content Updates

### Contact Information
- Email: `elect@brandonoliverforjudge.com`
- Treasurer: Steve Vacco, Treasurer c/o Oliver for Judge
- Address: 1059 Gulf Rd., Elyria, OH 44035

### Donation Limits
- Individual: $800 maximum
- Organization: $5,000 maximum
- No corporate checks

### Social Media Placeholders
Currently using placeholder handles - update in `/src/components/Footer/Footer.jsx`:
- Facebook: `@BrandonOliverForJudge`
- Instagram: `@brandonoliverforjudge`
- X/Twitter: `@BrandonOliver4J`
- TikTok: `@brandonoliverforjudge`

## 🌐 Deployment

### GitHub Pages
The site is configured for deployment to GitHub Pages with base path `/oliver-for-judge`.

To deploy:
```bash
npm run build
# Push the dist folder to gh-pages branch
```

### Other Platforms
- **Netlify**: Connect your repo and deploy automatically
- **Vercel**: Import project and deploy
- **Custom Server**: Upload contents of `dist/` folder

## 📱 Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Minimum: ES2020 support

## 🤝 Contributing

This is a private campaign website. For updates or changes, contact the campaign team.

## 📄 License

© 2025 Oliver for Judge. All rights reserved.

---

**Paid for by Oliver for Judge**
