import { sendOrderConfirmation } from './utils/emailService.js';

// Sample order data for testing
const sampleOrder = {
  _id: '693a34bf39a87b7369991dfe',
  orderNumber: 'ORD-1733920123456-5',
  customerInfo: {
    name: 'John Doe',
    email: 'johndoe@example.com',
    phone: '+1234567890',
    address: '123 Main St, City, State 12345',
    paymentMethod: 'Cash'
  },
  items: [
    {
      product: {
        name: 'Cappuccino',
        image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&h=400&fit=crop'
      },
      quantity: 2,
      price: 4.50
    },
    {
      product: {
        name: 'Croissant',
        image: 'https://images.unsplash.com/photo-1551027653-0b68f0c4d150?w=400&h=400&fit=crop'
      },
      quantity: 1,
      price: 3.25
    }
  ],
  total: 12.25,
  status: 'Pending',
  createdAt: new Date()
};

// Test the email sending function
console.log('Testing email notification...');
sendOrderConfirmation(sampleOrder)
  .then(result => {
    if (result.success) {
      console.log('✅ Email sent successfully!');
      console.log('Message ID:', result.messageId);
    } else {
      console.log('❌ Failed to send email:', result.error || result.message);
    }
  })
  .catch(error => {
    console.error('❌ Error sending email:', error);
  });