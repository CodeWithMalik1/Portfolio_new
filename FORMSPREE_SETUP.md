# Formspree Setup Guide

This portfolio uses **Formspree** to send contact form emails directly from the browser without a backend server. Formspree is a reliable, free alternative to EmailJS.

## Why Formspree?

✅ **Free tier**: 50 submissions per month (plenty for portfolios)  
✅ **No backend required**: Works entirely from frontend  
✅ **Easy setup**: Just need one form ID  
✅ **Reliable**: Used by thousands of developers  
✅ **No dependencies**: No npm packages needed  

## Setup Steps:

### 1. Create Formspree Account

1. Go to [https://formspree.io/](https://formspree.io/)
2. Click **"Sign Up"** (free account)
3. Sign up with:
   - Email address
   - Or use Google/GitHub authentication

### 2. Create a New Form

1. After signing in, click **"New Form"**
2. Fill in the form details:
   - **Name**: Portfolio Contact Form
   - **Email to send to**: `malikmohammed2067@gmail.com` (your email)
   - **Form name**: Contact Form

3. Click **"Create Form"**

### 3. Get Your Form Endpoint

After creating the form, you'll see:
- **Form endpoint**: Something like `https://formspree.io/f/xjvpqxyz`
- This is your **Form ID** (the part after `/f/`)

**Copy the full endpoint URL** - you'll need this!

### 4. Update Contact.jsx

Open `src/components/Contact.jsx` and find this line (around line 24):

```javascript
const formspreeEndpoint = 'https://formspree.io/f/YOUR_FORMSPREE_ID'
```

Replace `YOUR_FORMSPREE_ID` with your actual form endpoint.

**Example:**
```javascript
const formspreeEndpoint = 'https://formspree.io/f/xjvpqxyz'
```

### 5. Configure Form Settings (Optional)

In Formspree dashboard:
1. Go to **Settings** for your form
2. Set up **Email notifications**:
   - Enable "Send me email notifications"
   - Add your email: `malikmohammed2067@gmail.com`
3. Enable **Auto-responder** (optional):
   - Send automatic thank-you emails to visitors
4. Set up **Spam protection**:
   - Enable honeypot (recommended)
   - Enable reCAPTCHA if needed

## Testing

1. Fill out the contact form on your portfolio
2. Submit the form
3. Check:
   - Your email inbox for the message
   - Formspree dashboard for submission logs

## Free Tier Limits

- ✅ 50 submissions per month (free)
- ✅ Email notifications
- ✅ Spam protection
- ✅ Form analytics

**Upgrade options available** if you need more submissions.

## Alternative: Web3Forms (Completely Free)

If you want an alternative that has no limits, try **Web3Forms**:

### Web3Forms Setup:

1. Go to [https://web3forms.com/](https://web3forms.com/)
2. Enter your email and get an access key
3. Update `Contact.jsx`:

```javascript
const handleSubmit = async (e) => {
  e.preventDefault()
  setIsSubmitting(true)
  setSubmitStatus(null)

  const web3formsEndpoint = 'https://api.web3forms.com/submit'
  const accessKey = 'YOUR_ACCESS_KEY' // Get from web3forms.com

  try {
    const response = await fetch(web3formsEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        access_key: accessKey,
        name: formData.name,
        email: formData.email,
        message: formData.message,
        subject: `New Contact Form Message from ${formData.name}`
      })
    })

    const result = await response.json()
    
    if (result.success) {
      setSubmitStatus('success')
      setFormData({ name: '', email: '', message: '' })
      setTimeout(() => setSubmitStatus(null), 5000)
    } else {
      throw new Error(result.message || 'Form submission failed')
    }
  } catch (error) {
    console.error('Form submission error:', error)
    setSubmitStatus('error')
  } finally {
    setIsSubmitting(false)
  }
}
```

## Troubleshooting

**Form not submitting?**
- Check browser console for errors
- Verify the form endpoint URL is correct
- Make sure you're not blocking JavaScript
- Check Formspree dashboard for submission logs

**Not receiving emails?**
- Check spam folder
- Verify email in Formspree settings
- Check Formspree dashboard for submissions
- Ensure email notifications are enabled

**Need help?**
- Formspree docs: https://help.formspree.io/
- Formspree status: https://status.formspree.io/

That's it! Your contact form will now send emails using Formspree! 🎉
