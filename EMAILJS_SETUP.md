# EmailJS Setup Guide

This portfolio uses EmailJS to send contact form emails directly from the browser without a backend server.

## Setup Steps:

### 1. Create EmailJS Account
1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account (allows 200 emails/month)
3. Verify your email address

### 2. Add Email Service
1. In EmailJS dashboard, go to **Email Services**
2. Click **Add New Service**
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the connection steps
5. Copy the **Service ID** (e.g., `service_xxxxxxx`)

### 3. Create Email Template
1. Go to **Email Templates** in the dashboard
2. Click **Create New Template**
3. Use this template structure:

**Subject:**
```
New Contact Form Message from {{from_name}}
```

**Content:**
```
Hello,

You have received a new message from your portfolio contact form:

Name: {{from_name}}
Email: {{from_email}}
Reply To: {{reply_to}}

Message:
{{message}}

---
This email was sent from your portfolio website.
```

4. Save the template and copy the **Template ID** (e.g., `template_xxxxxxx`)

### 4. Get Public Key
1. Go to **Account** → **General** in EmailJS dashboard
2. Copy your **Public Key** (e.g., `xxxxxxxxxxxxx`)

### 5. Update Contact.jsx
Open `src/components/Contact.jsx` and replace these values:

```javascript
const serviceId = 'YOUR_SERVICE_ID' // Replace with your Service ID
const templateId = 'YOUR_TEMPLATE_ID' // Replace with your Template ID
const publicKey = 'YOUR_PUBLIC_KEY' // Replace with your Public Key
const recipientEmail = 'your-email@example.com' // Replace with your email address
```

### Example:
```javascript
const serviceId = 'service_abc123'
const templateId = 'template_xyz789'
const publicKey = 'abcdefghijklmnop'
const recipientEmail = 'malik.mohammed@example.com'
```

## Testing

1. Fill out the contact form on your portfolio
2. Submit the form
3. Check your email inbox for the message

## Free Tier Limits

- 200 emails per month
- Perfect for personal portfolios
- Upgrade available if needed

## Security Note

The Public Key is safe to use in frontend code, but make sure to:
- Set up rate limiting in EmailJS dashboard
- Monitor your email usage
- Consider upgrading if you expect high traffic

That's it! Your contact form will now send emails directly to your inbox.
