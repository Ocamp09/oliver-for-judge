# Email Setup Instructions

The volunteer form is configured to send emails to `elect@brandonoliverforjudge.com` using Web3Forms.

## Why Web3Forms?

- ✅ **Unlimited submissions** - No monthly limits
- ✅ **Free forever** - No credit card required
- ✅ **No dependencies** - Simple fetch API
- ✅ **Spam protection** - Built-in honeypot and reCAPTCHA support
- ✅ **Email notifications** - Instant delivery to your inbox
- ✅ **Custom redirects** - Control success/error flows

## Setup Steps

### 1. Get Your Access Key
1. Go to [https://web3forms.com](https://web3forms.com)
2. Click "Get Started" or "Create Access Key"
3. Enter your email: `elect@brandonoliverforjudge.com`
4. Click "Create Access Key"
5. Check your email for the access key (it looks like: `a1b2c3d4-e5f6-g7h8-i9j0-k1l2m3n4o5p6`)

**Note**: The access key is public and safe to include in your code. It's not a secret.

### 2. Update the Code
In `/src/components/Volunteer/Volunteer.jsx`, find this line:
```javascript
const WEB3FORMS_ACCESS_KEY = "YOUR_ACCESS_KEY_HERE";
```

Replace `YOUR_ACCESS_KEY_HERE` with your actual access key:
```javascript
const WEB3FORMS_ACCESS_KEY = "a1b2c3d4-e5f6-g7h8-i9j0-k1l2m3n4o5p6";
```

### 3. Rebuild and Deploy
```bash
npm run build
npm run dev  # or deploy to your hosting
```

That's it! Your form is now ready to send emails.

## What Gets Sent

When someone submits the volunteer form, an email will be sent to `elect@brandonoliverforjudge.com` with:

- **Subject**: User's subject or "New Volunteer: [First Name] [Last Name]"
- **From**: The volunteer's name and email
- **Content**:
  - Full Name
  - Email address
  - Phone number (if provided)
  - Involvement preferences (Yard Sign, Volunteer, or both)
  - Subject line (if provided)
  - Message (if provided)

## Advanced Configuration (Optional)

### Add reCAPTCHA (Recommended for Production)
Protect against spam bots:

1. Get reCAPTCHA keys from [Google reCAPTCHA](https://www.google.com/recaptcha/admin)
2. Add to your form in `Volunteer.jsx`:
```javascript
// In formData object
"g-recaptcha-response": recaptchaToken,
```

### Customize Email Template
In the Web3Forms dashboard (if you upgrade to Pro), you can:
- Customize email templates
- Add your logo
- Change email styling
- Set up auto-responders

### Add File Uploads
Web3Forms supports file attachments up to 5MB per submission.

### Webhooks
Integrate with Zapier, Make, or custom webhooks to:
- Add submissions to Google Sheets
- Send to Slack
- Update CRM systems
- Trigger other automations

## Testing

1. After adding your access key, start the dev server:
   ```bash
   npm run dev
   ```

2. Open http://localhost:5173/oliver-for-judge

3. Fill out the volunteer form with test data

4. Submit and check your email at `elect@brandonoliverforjudge.com`

5. You should receive the email within seconds

## Troubleshooting

### Not receiving emails?
- **Check spam folder** - Web3Forms emails might be filtered
- **Verify access key** - Make sure it's copied correctly
- **Check browser console** - Look for any error messages
- **Confirm email address** - Ensure `elect@brandonoliverforjudge.com` is correct

### Form not submitting?
- **Check access key** - Verify it's not "YOUR_ACCESS_KEY_HERE"
- **Check internet connection** - Form needs internet to submit
- **Look at browser console** - Check for JavaScript errors

### Getting spam?
- Enable Web3Forms honeypot (enabled by default)
- Add reCAPTCHA v3 (invisible captcha)
- Monitor submissions in Web3Forms dashboard

## Support & Documentation

- **Web3Forms Docs**: https://docs.web3forms.com
- **React Integration**: https://web3forms.com/platforms/react-contact-form
- **Support Email**: support@web3forms.com
- **Status Page**: https://status.web3forms.com

## Comparison with Formspree

| Feature | Web3Forms | Formspree Free |
|---------|-----------|----------------|
| Monthly Submissions | Unlimited | 50 |
| Cost | Free | Free (paid for more) |
| Setup | Access key only | Account required |
| Dependencies | None (fetch API) | React library |
| Spam Protection | Built-in | Available |
| File Uploads | Yes (5MB) | No (paid feature) |

Web3Forms is the better choice for this campaign website with unlimited submissions!
