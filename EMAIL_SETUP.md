# Email Configuration Guide

## Setup Instructions

### 1. Gmail Setup (Recommended)

1. **Enable 2-Factor Authentication** on your Gmail account
2. **Generate App Password**:

   - Go to Google Account settings
   - Security → 2-Step Verification → App passwords
   - Generate a new app password for "Mail"
   - Copy the 16-character password

3. **Update .env file**:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-16-character-app-password
```

### 2. Other Email Providers

#### Outlook/Hotmail:

```env
SMTP_HOST=smtp-mail.outlook.com
SMTP_PORT=587
SMTP_USER=your-email@outlook.com
SMTP_PASS=your-password
```

#### Yahoo:

```env
SMTP_HOST=smtp.mail.yahoo.com
SMTP_PORT=587
SMTP_USER=your-email@yahoo.com
SMTP_PASS=your-app-password
```

### 3. Test Email Configuration

The system will automatically test the email configuration when the server starts. Look for:

- ✅ "Email configuration is valid" - Configuration is working
- ❌ "Email configuration error" - Check your settings

### 4. Email Features

- **Automatic notifications** when CV is created successfully
- **Professional HTML email template** with download link
- **Fallback text version** for email clients that don't support HTML
- **Error handling** - CV creation continues even if email fails

### 5. Troubleshooting

**Common Issues:**

- **"Invalid login"**: Check your email/password
- **"Connection timeout"**: Check SMTP host/port
- **"Authentication failed"**: Use app password instead of regular password for Gmail

**For Gmail users:**

- Make sure 2FA is enabled
- Use app password, not your regular password
- Check if "Less secure app access" is disabled (it should be)

