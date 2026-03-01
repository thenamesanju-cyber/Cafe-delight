# Email Notification Setup Guide

This guide will help you set up email notifications for order confirmations in your cafe management system.

## 📧 Features

When a customer places an order, they will automatically receive a beautiful email confirmation containing:
- Order ID and date
- Complete list of items with quantities and prices
- Total amount in Indian Rupees (₹)
- Customer information
- Delivery details
- Estimated delivery time
- Professional cafe-themed design

## 🔧 Setup Instructions

### Option 1: Using Gmail (Recommended for Testing)

1. **Enable 2-Step Verification**
   - Go to your Google Account: https://myaccount.google.com/
   - Navigate to Security
   - Enable 2-Step Verification if not already enabled

2. **Create an App Password**
   - Still in Google Account > Security
   - Under "2-Step Verification", find "App passwords"
   - Click "App passwords"
   - Select "Mail" and "Other (Custom name)"
   - Enter "Cafe Management System"
   - Click "Generate"
   - Copy the 16-character password (it will look like: `xxxx xxxx xxxx xxxx`)

3. **Update .env File**
   - Open `backend/.env`
   - Update the following lines:
   ```env
   EMAIL_SERVICE=gmail
   EMAIL_USER=your-gmail-address@gmail.com
   EMAIL_PASSWORD=xxxx xxxx xxxx xxxx
   ```
   - Replace `your-gmail-address@gmail.com` with your Gmail address
   - Replace `xxxx xxxx xxxx xxxx` with the App Password you generated

4. **Restart the Backend Server**
   ```bash
   # Stop the current server (Ctrl+C)
   # Then restart
   npm run dev
   ```

### Option 2: Using Other Email Services

You can use other email services like Outlook, Yahoo, etc. Update your `.env` file accordingly:

**For Outlook/Hotmail:**
```env
EMAIL_SERVICE=hotmail
EMAIL_USER=your-email@outlook.com
EMAIL_PASSWORD=your-password
```

**For Yahoo:**
```env
EMAIL_SERVICE=yahoo
EMAIL_USER=your-email@yahoo.com
EMAIL_PASSWORD=your-app-password
```

**For Custom SMTP:**
```env
EMAIL_SERVICE=
EMAIL_HOST=smtp.yourprovider.com
EMAIL_PORT=587
EMAIL_USER=your-email@domain.com
EMAIL_PASSWORD=your-password
```

## 🧪 Testing Email Functionality

### Test Without Email Configuration
The system will work fine even without email configuration. It will simply log order details to the console instead of sending emails.

### Test With Email Configuration

1. **Place a Test Order**
   - Go to the menu page
   - Add items to cart
   - Click "Checkout" or "Order Now"
   - Fill in customer information with a valid email address
   - Submit the order

2. **Check the Results**
   - Check your backend console for success/error messages
   - Check the email inbox for the order confirmation
   - Email should arrive within 1-2 minutes

3. **Console Messages**
   - Success: `Order confirmation email sent successfully`
   - No config: `Email configuration not set. Skipping email notification.`
   - Error: `Failed to send email: [error message]`

## 🎨 Email Template Features

The order confirmation email includes:
- ☕ Cafe-themed header with gradient background
- 📋 Complete order details with item breakdown
- 💰 Total amount in Indian Rupees (₹)
- 👤 Customer information section
- 📦 Estimated delivery time (30-45 minutes)
- 🎨 Professional, mobile-responsive design
- ✉️ Beautifully formatted HTML email

## 🔒 Security Best Practices

1. **Never commit .env file to version control**
   - The `.env` file is already in `.gitignore`
   
2. **Use App Passwords, not regular passwords**
   - For Gmail, always use App Passwords
   - Never use your main account password

3. **For Production**
   - Use environment variables from your hosting provider
   - Consider using dedicated email services like SendGrid, Mailgun, or AWS SES
   - Enable rate limiting to prevent email spam

## 🐛 Troubleshooting

### Email Not Sending

1. **Check Console Logs**
   - Look for error messages in the backend console
   - Common errors: authentication failure, invalid credentials

2. **Verify Credentials**
   - Double-check EMAIL_USER and EMAIL_PASSWORD in .env
   - Ensure no extra spaces or quotes

3. **Gmail Users**
   - Make sure 2-Step Verification is enabled
   - Use App Password, not regular password
   - Check if "Less secure app access" is enabled (if not using App Password)

4. **Firewall/Network Issues**
   - Check if port 587 or 465 is blocked
   - Try from a different network

### Email Goes to Spam

1. **For Testing**
   - Check spam/junk folder
   - Mark as "Not Spam"

2. **For Production**
   - Set up SPF, DKIM, and DMARC records for your domain
   - Use a professional email service
   - Warm up your sending domain

## 📝 Email Not Required for Development

If you don't want to set up email right now:
- The system works perfectly without email configuration
- Orders are still saved to the database
- Order details are logged to the console
- You can set up email later when needed

## 🚀 Next Steps

Once email is working:
1. Customize the email template in `backend/utils/emailService.js`
2. Add more email types (order status updates, cancellations, etc.)
3. Consider using email templates from services like SendGrid
4. Add email notifications for order status changes

## 📞 Support

If you encounter any issues:
1. Check the console logs for detailed error messages
2. Verify your email service credentials
3. Test with a simple email first
4. Check your email provider's documentation

---

**Note:** Email functionality is optional. The cafe management system will continue to work normally whether or not email is configured.
