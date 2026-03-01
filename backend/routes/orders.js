import express from 'express';
import Order from '../models/Order.js';
import { sendOrderConfirmation } from '../utils/emailService.js';

const router = express.Router();

// Get all orders (for staff/admin)
router.get('/', async (req, res) => {
  try {
    const { status } = req.query;
    const query = status ? { status } : {};
    const orders = await Order.find(query)
      .populate('items.product')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get orders by customer email
router.get('/customer/:email', async (req, res) => {
  try {
    const orders = await Order.find({ customerEmail: req.params.email })
      .populate('items.product')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single order
router.get('/:id', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('items.product');
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create new order
router.post('/', async (req, res) => {
  try {
    console.log('Received order request:', JSON.stringify(req.body, null, 2));
    
    const order = new Order(req.body);
    console.log('Created order object, attempting to save...');
    
    await order.save();
    console.log('✅ Order confirmed successfully with ID:', order._id);
    
    const populatedOrder = await Order.findById(order._id)
      .populate('items.product');
    console.log('Order populated successfully');
    
    // Send order confirmation email
    if (populatedOrder.customerInfo?.email) {
      // Send email asynchronously (don't wait for it to complete)
      sendOrderConfirmation(populatedOrder)
        .then(result => {
          if (result.success) {
            console.log('Order confirmation email sent successfully');
          } else {
            console.log('Failed to send email:', result.error || result.message);
          }
        })
        .catch(err => {
          console.error('Email sending error:', err);
        });
    }
    
    console.log('Sending response to client...');
    res.status(201).json(populatedOrder);
  } catch (error) {
    console.error('Error creating order:', error);
    console.error('Error stack:', error.stack);
    res.status(400).json({ error: error.message });
  }
});

// Update order status (staff/admin only)
router.patch('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    ).populate('items.product');
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update payment status
router.patch('/:id/payment', async (req, res) => {
  try {
    const { paymentStatus } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { paymentStatus },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Send order confirmation email for existing order
router.post('/:id/send-confirmation-email', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('items.product');

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    // Send order confirmation email
    const emailResult = await sendOrderConfirmation(order);

    if (emailResult.success) {
      res.json({
        success: true,
        message: 'Order confirmation email sent successfully',
        messageId: emailResult.messageId
      });
    } else {
      res.status(500).json({
        success: false,
        error: emailResult.error || 'Failed to send email'
      });
    }
  } catch (error) {
    console.error('Error sending confirmation email:', error);
    res.status(500).json({ error: error.message });
  }
});

export default router;

