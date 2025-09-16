# Environment Variables Setup

## Required Environment Variables

You need to create a `.env` file in your project root with the following variables:

```env
# Database Configuration
DATABASE_URL="file:./dev.db"

# SMTP Email Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# Server Configuration
PORT=3000
NODE_ENV=development
```

## Gmail SMTP Setup

To use Gmail SMTP, you need to:

1. **Enable 2-Factor Authentication** on your Gmail account
2. **Generate an App Password**:
   - Go to Google Account settings
   - Security → 2-Step Verification → App passwords
   - Generate a new app password for "Mail"
   - Use this password in `SMTP_PASS`

## Alternative SMTP Providers

You can also use other email providers:

### Outlook/Hotmail
```env
SMTP_HOST=smtp-mail.outlook.com
SMTP_PORT=587
SMTP_USER=your-email@outlook.com
SMTP_PASS=your-password
```

### Yahoo
```env
SMTP_HOST=smtp.mail.yahoo.com
SMTP_PORT=587
SMTP_USER=your-email@yahoo.com
SMTP_PASS=your-app-password
```

## Testing Email Configuration

After setting up your `.env` file, you can test the email configuration using the test endpoint:

```bash
# Test email configuration
curl -X POST http://localhost:3000/api/cv/send-simple-email \
  -H "Content-Type: application/json" \
  -d '{"email": "test@example.com", "message": "Test email"}'
```

## Important Notes

- Never commit your `.env` file to version control
- The `.env` file should be in your project root directory
- Make sure to restart your server after creating/updating the `.env` file
- For production, use environment variables provided by your hosting platform


