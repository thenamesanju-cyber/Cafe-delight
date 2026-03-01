import nodemailer from 'nodemailer';

// Create reusable transporter object using SMTP transport
const createTransporter = () => {
  // For development, you can use a test account or configure your own SMTP
  // For production, use environment variables for security
  
  const transporter = nodemailer.createTransport({
    service: process.env.EMAIL_SERVICE || 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD
    }
  });

  return transporter;
};

// Generate order confirmation email HTML
const generateOrderEmailHTML = (order) => {
  const itemsHTML = order.items.map(item => `
    <tr>
      <td style="padding: 10px; border-bottom: 1px solid #ddd;">
        ${item.product?.name || 'Unknown Product'}
      </td>
      <td style="padding: 10px; border-bottom: 1px solid #ddd; text-align: center;">
        ${item.quantity}
      </td>
      <td style="padding: 10px; border-bottom: 1px solid #ddd; text-align: right;">
        ₹${(item.price * item.quantity).toFixed(2)}
      </td>
    </tr>
  `).join('');

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Order Confirmation</title>
    </head>
    <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="background: linear-gradient(135deg, #8B4513 0%, #D2691E 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
        <h1 style="color: white; margin: 0; font-size: 28px;">✅ Order Confirmed Successfully!</h1>
      </div>
      
      <div style="background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px;">
        <h2 style="color: #8B4513; margin-top: 0;">Thank You for Your Order!</h2>
        
        <p style="font-size: 16px;">Dear ${order.customerInfo?.name || 'Valued Customer'},</p>
        
        <div style="background: #D1FAE5; border-left: 4px solid #10B981; padding: 15px; margin: 20px 0; border-radius: 4px;">
          <p style="margin: 0; color: #065F46; font-weight: bold;">
            🎉 Your order has been successfully confirmed and is being prepared!
          </p>
        </div>
        
        <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
          <h3 style="color: #8B4513; margin-top: 0;">Order Details</h3>
          <p><strong>Order ID:</strong> #${order._id?.toString().slice(-8).toUpperCase() || 'N/A'}</p>
          <p><strong>Order Date:</strong> ${new Date(order.createdAt).toLocaleDateString('en-IN', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}</p>
          <p><strong>Status:</strong> <span style="color: #D97706; font-weight: bold;">${order.status || 'Pending'}</span></p>
        </div>
        
        <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
          <h3 style="color: #8B4513; margin-top: 0;">Items Ordered</h3>
          <table style="width: 100%; border-collapse: collapse;">
            <thead>
              <tr style="background: #f3f4f6;">
                <th style="padding: 10px; text-align: left; border-bottom: 2px solid #8B4513;">Item</th>
                <th style="padding: 10px; text-align: center; border-bottom: 2px solid #8B4513;">Quantity</th>
                <th style="padding: 10px; text-align: right; border-bottom: 2px solid #8B4513;">Price</th>
              </tr>
            </thead>
            <tbody>
              ${itemsHTML}
            </tbody>
            <tfoot>
              <tr>
                <td colspan="2" style="padding: 15px; text-align: right; font-weight: bold; font-size: 18px; border-top: 2px solid #8B4513;">
                  Total:
                </td>
                <td style="padding: 15px; text-align: right; font-weight: bold; font-size: 18px; color: #8B4513; border-top: 2px solid #8B4513;">
                  ₹${order.total.toFixed(2)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
        
        <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
          <h3 style="color: #8B4513; margin-top: 0;">Delivery Information</h3>
          <p><strong>Name:</strong> ${order.customerInfo?.name || 'N/A'}</p>
          <p><strong>Email:</strong> ${order.customerInfo?.email || 'N/A'}</p>
          <p><strong>Phone:</strong> ${order.customerInfo?.phone || 'N/A'}</p>
          <p><strong>Address:</strong> ${order.customerInfo?.address || 'N/A'}</p>
          <p><strong>Payment Method:</strong> ${order.customerInfo?.paymentMethod || 'N/A'}</p>
        </div>
        
        <div style="background: #FEF3C7; border-left: 4px solid #F59E0B; padding: 15px; margin: 20px 0; border-radius: 4px;">
          <p style="margin: 0;"><strong>📦 Estimated Delivery Time:</strong> 30-45 minutes</p>
        </div>
        
        <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd;">
          <p style="color: #666; font-size: 14px;">
            If you have any questions about your order, please don't hesitate to contact us.
          </p>
          <p style="color: #666; font-size: 14px; margin-top: 20px;">
            Thank you for choosing our cafe! ☕
          </p>
        </div>
      </div>
      
      <div style="text-align: center; margin-top: 20px; color: #999; font-size: 12px;">
        <p>This is an automated email. Please do not reply to this message.</p>
      </div>
    </body>
    </html>
  `;
};

// Send order confirmation email
const sendOrderConfirmation = async (order) => {
  try {
    // Check if email configuration is available
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASSWORD) {
      console.log('Email configuration not set. Skipping email notification.');
      console.log('Order details:', {
        orderId: order._id,
        customer: order.customerInfo?.name,
        email: order.customerInfo?.email,
        total: order.total
      });
      return { success: true, message: 'Email configuration not set' };
    }

    const transporter = createTransporter();
    
    const mailOptions = {
      from: `"Cafe Management" <${process.env.EMAIL_USER}>`,
      to: order.customerInfo?.email,
      subject: `✅ Order Confirmed Successfully - #${order._id?.toString().slice(-8).toUpperCase()}`,
      html: generateOrderEmailHTML(order)
    };

    const info = await transporter.sendMail(mailOptions);
    
    console.log('Order confirmation email sent:', info.messageId);
    return { success: true, messageId: info.messageId };
    
  } catch (error) {
    console.error('Error sending order confirmation email:', error);
    return { success: false, error: error.message };
  }
};

export {
  sendOrderConfirmation
};
