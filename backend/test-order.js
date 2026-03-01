import mongoose from 'mongoose';
import Order from './models/Order.js';
import Product from './models/Product.js';

const createTestOrder = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/cafe_db');

    // Get a sample product
    const product = await Product.findOne();
    if (!product) {
      console.log('No products found. Run seed.js first.');
      process.exit(1);
    }

    // Create a test order
    const testOrder = new Order({
      customerName: 'Test Customer',
      customerEmail: 'test@example.com',
      customerInfo: {
        name: 'Test Customer',
        email: 'test@example.com',
        phone: '123-456-7890',
        address: '123 Test St',
        paymentMethod: 'Credit Card'
      },
      items: [{
        product: product._id,
        quantity: 2,
        price: product.price
      }],
      total: product.price * 2,
      totalAmount: product.price * 2,
      status: 'Pending',
      paymentStatus: 'Paid'
    });

    await testOrder.save();
    console.log('Test order created with ID:', testOrder._id);

    process.exit(0);
  } catch (error) {
    console.error('Error creating test order:', error);
    process.exit(1);
  }
};

createTestOrder();
