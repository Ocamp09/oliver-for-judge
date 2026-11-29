# Quick Start Guide

The volunteer form is **already configured** and ready to send emails to `elect@brandonoliverforjudge.com`!

## Test It Right Now (1 minute)

```bash
npm run dev
```

1. Open http://localhost:5173/oliver-for-judge
2. Scroll to the volunteer form
3. Fill it out with test data
4. Click Submit
5. Check `elect@brandonoliverforjudge.com` inbox (and spam folder)

**That's it!** The form is already set up with Web3Forms and will send unlimited emails for free.

## Deploy to GitHub Pages

When ready to go live:

```bash
npm run build
```

Then push your code to GitHub and enable GitHub Pages in your repository settings:
1. Go to Settings > Pages
2. Source: Deploy from a branch
3. Branch: Select your branch and `/dist` folder (or use a GitHub Action)

## What Emails Look Like

When someone submits the form, you'll receive an email at `elect@brandonoliverforjudge.com` with:
- **Subject**: Their custom subject or "New Volunteer: [First Name] [Last Name]"
- **From**: Their name and email address
- **Content**: All form fields formatted nicely
- **Instant delivery** - Usually within seconds

## Need Help?

- **Not receiving emails?** Check spam folder and verify the email address
- **Form not submitting?** Check browser console for errors
- **More details**: See [WEB3FORMS_SETUP.md](./WEB3FORMS_SETUP.md)

---

**No setup required!** The form is already configured and ready to use.
