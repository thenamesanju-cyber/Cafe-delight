'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Cart from '@/components/Cart';
import ProtectedRoute from '@/components/ProtectedRoute';
import { useCartStore } from '@/store/cartStore';
import { createOrder } from '@/lib/api';
import { User, Mail, Phone, MapPin, CreditCard, CheckCircle, Clock, Package, Truck } from 'lucide-react';

export default function OrderPage() {
  const router = useRouter();
  const { items, getTotal, clearCart } = useCartStore();
  const [loading, setLoading] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    deliveryAddress: '',
    paymentMethod: 'Cash',
    specialInstructions: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.customerName.trim()) {
      newErrors.customerName = 'Name is required';
    }

    if (!formData.customerEmail.trim()) {
      newErrors.customerEmail = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.customerEmail)) {
      newErrors.customerEmail = 'Invalid email format';
    }

    if (!formData.customerPhone.trim()) {
      newErrors.customerPhone = 'Phone number is required';
    } else if (!/^\+?[\d\s-]{10,}$/.test(formData.customerPhone)) {
      newErrors.customerPhone = 'Invalid phone number';
    }

    if (!formData.deliveryAddress.trim()) {
      newErrors.deliveryAddress = 'Delivery address is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();

    if (items.length === 0) {
      alert('Your cart is empty. Please add items before placing an order.');
      return;
    }

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      console.log('Creating order with items:', items);
      
      // Filter out items with temporary IDs and handle them
      const validItems = [];
      const itemsForOrder = [];
      
      for (const item of items) {
        // Check if product ID is a valid MongoDB ObjectId (24 hex characters)
        const isValidObjectId = /^[0-9a-fA-F]{24}$/.test(item.productId);
        
        if (isValidObjectId) {
          // Valid product from database
          itemsForOrder.push({
            product: item.productId,
            quantity: item.quantity,
            customizations: item.customizations,
            price: item.price,
          });
          validItems.push(item);
        } else {
          console.log('Skipping item with temporary ID:', item.productId, item.product.name);
          // For temp items, we'll create a note in special instructions
        }
      }
      
      if (itemsForOrder.length === 0) {
        alert('⚠️ Unable to place order\n\nYour cart contains items that are not in our database yet.\n\nPlease:\n1. Go to Menu page\n2. Add items from the product list (not the coffee/tea image sections)\n3. Then place your order\n\nOR\n\nAsk the admin to add these items to the menu first.');
        setLoading(false);
        return;
      }
      
      const orderData = {
        items: itemsForOrder,
        total: getTotal(),
        totalAmount: getTotal(),
        customerName: formData.customerName,
        customerEmail: formData.customerEmail,
        customerInfo: {
          name: formData.customerName,
          email: formData.customerEmail,
          phone: formData.customerPhone,
          address: formData.deliveryAddress,
          paymentMethod: formData.paymentMethod
        },
        paymentMethod: formData.paymentMethod,
        specialInstructions: formData.specialInstructions,
        status: 'Pending',
        paymentStatus: formData.paymentMethod === 'Cash' ? 'Pending' : 'Paid',
      };

      console.log('Sending order data:', orderData);
      const response = await createOrder(orderData);
      console.log('Order created successfully:', response);
      
      // Clear cart
      clearCart();

      // Redirect to success page with order details
      router.push(`/order/success?orderId=${response._id}&orderNumber=${response.orderNumber}&total=${getTotal().toFixed(2)}`);
    } catch (error: any) {
      console.error('Error creating order:', error);
      console.error('Error details:', error.response?.data || error.message);
      
      // Show more detailed error message
      const errorMessage = error.response?.data?.error || error.message || 'Unknown error occurred';
      alert(`Failed to place order: ${errorMessage}\n\nPlease check the console for more details.`);
    } finally {
      setLoading(false);
    }
  };

  if (orderSuccess) {
    return (
      <div className="min-h-screen bg-cafe-cream">
        <Navbar />
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-3xl mx-auto">
            {/* Success Card */}
            <div className="bg-white rounded-lg shadow-lg p-8 text-center mb-6">
              <div className="mb-6">
                <CheckCircle className="w-20 h-20 text-green-500 mx-auto" />
              </div>
              <h1 className="text-3xl font-bold text-cafe-dark mb-4">Order Placed Successfully!</h1>
              <p className="text-xl text-gray-600 mb-2">Order Number: <span className="font-bold text-cafe-brown">#{orderNumber}</span></p>
              <p className="text-gray-600 mb-6">Thank you for your order. We'll start preparing it right away!</p>
              
              {/* Order Timeline */}
              <div className="mt-8 mb-6">
                <h3 className="text-lg font-bold text-cafe-dark mb-4">Order Status</h3>
                <div className="flex justify-between items-center max-w-md mx-auto">
                  <div className="text-center">
                    <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center mx-auto mb-2">
                      <CheckCircle className="w-6 h-6 text-white" />
                    </div>
                    <p className="text-xs font-semibold">Confirmed</p>
                  </div>
                  <div className="flex-1 h-1 bg-gray-300 mx-2"></div>
                  <div className="text-center">
                    <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center mx-auto mb-2">
                      <Package className="w-6 h-6 text-gray-500" />
                    </div>
                    <p className="text-xs font-semibold text-gray-500">Preparing</p>
                  </div>
                  <div className="flex-1 h-1 bg-gray-300 mx-2"></div>
                  <div className="text-center">
                    <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center mx-auto mb-2">
                      <Truck className="w-6 h-6 text-gray-500" />
                    </div>
                    <p className="text-xs font-semibold text-gray-500">On the way</p>
                  </div>
                </div>
              </div>

              {/* Estimated Time */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 max-w-md mx-auto mb-6">
                <div className="flex items-center justify-center gap-2">
                  <Clock className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="text-sm font-semibold text-blue-900">Estimated Delivery Time</p>
                    <p className="text-lg font-bold text-blue-700">30-45 minutes</p>
                  </div>
                </div>
              </div>

              <p className="text-sm text-gray-500">Redirecting to orders page...</p>
            </div>

            {/* Order Details Card */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold text-cafe-dark mb-4">Order Details</h3>
              <div className="space-y-3">
                {items.map((item, index) => (
                  <div key={index} className="flex justify-between items-center pb-3 border-b">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded bg-cafe-cream flex items-center justify-center">
                        {item.product.image ? (
                          <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover rounded" />
                        ) : (
                          <span className="text-xl">☕</span>
                        )}
                      </div>
                      <div>
                        <p className="font-semibold text-sm">{item.product.name}</p>
                        <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <p className="font-bold text-cafe-brown">₹{(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
                <div className="pt-3 flex justify-between items-center">
                  <span className="font-bold text-lg">Total:</span>
                  <span className="font-bold text-xl text-cafe-brown">₹{(getTotal() * 1.08).toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-cafe-cream">
        <Navbar />
        <Cart />

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-center mb-2 text-cafe-dark">Complete Your Order</h1>
        <p className="text-center text-gray-600 mb-8">Please fill in your details to place your order</p>

        {/* Order Benefits Banner */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-lg p-4 border border-green-200">
              <div className="flex items-center gap-3">
                <div className="bg-green-500 rounded-full p-2">
                  <Truck className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-bold text-green-900 text-sm">Free Delivery</p>
                  <p className="text-xs text-green-700">On all orders</p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200">
              <div className="flex items-center gap-3">
                <div className="bg-blue-500 rounded-full p-2">
                  <Clock className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-bold text-blue-900 text-sm">Fast Service</p>
                  <p className="text-xs text-blue-700">30-45 min delivery</p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-r from-amber-50 to-amber-100 rounded-lg p-4 border border-amber-200">
              <div className="flex items-center gap-3">
                <div className="bg-amber-500 rounded-full p-2">
                  <Package className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-bold text-amber-900 text-sm">Fresh & Hot</p>
                  <p className="text-xs text-amber-700">Quality guaranteed</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-8">
          {/* Order Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmitOrder} className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold text-cafe-dark mb-6">Customer Information</h2>

              {/* Customer Name */}
              <div className="mb-4">
                <label className="block text-sm font-semibold text-cafe-dark mb-2">
                  <User className="inline w-4 h-4 mr-2" />
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="customerName"
                  value={formData.customerName}
                  onChange={handleInputChange}
                  className={`w-full p-3 border rounded-lg ${errors.customerName ? 'border-red-500' : 'border-gray-300'}`}
                  placeholder="Enter your full name"
                />
                {errors.customerName && <p className="text-red-500 text-sm mt-1">{errors.customerName}</p>}
              </div>

              {/* Customer Email */}
              <div className="mb-4">
                <label className="block text-sm font-semibold text-cafe-dark mb-2">
                  <Mail className="inline w-4 h-4 mr-2" />
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="customerEmail"
                  value={formData.customerEmail}
                  onChange={handleInputChange}
                  className={`w-full p-3 border rounded-lg ${errors.customerEmail ? 'border-red-500' : 'border-gray-300'}`}
                  placeholder="your.email@example.com"
                />
                {errors.customerEmail && <p className="text-red-500 text-sm mt-1">{errors.customerEmail}</p>}
              </div>

              {/* Customer Phone */}
              <div className="mb-4">
                <label className="block text-sm font-semibold text-cafe-dark mb-2">
                  <Phone className="inline w-4 h-4 mr-2" />
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="customerPhone"
                  value={formData.customerPhone}
                  onChange={handleInputChange}
                  className={`w-full p-3 border rounded-lg ${errors.customerPhone ? 'border-red-500' : 'border-gray-300'}`}
                  placeholder="+1 234 567 8900"
                />
                {errors.customerPhone && <p className="text-red-500 text-sm mt-1">{errors.customerPhone}</p>}
              </div>

              {/* Delivery Address */}
              <div className="mb-4">
                <label className="block text-sm font-semibold text-cafe-dark mb-2">
                  <MapPin className="inline w-4 h-4 mr-2" />
                  Delivery Address <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="deliveryAddress"
                  value={formData.deliveryAddress}
                  onChange={handleInputChange}
                  rows={3}
                  className={`w-full p-3 border rounded-lg ${errors.deliveryAddress ? 'border-red-500' : 'border-gray-300'}`}
                  placeholder="Enter your complete delivery address"
                />
                {errors.deliveryAddress && <p className="text-red-500 text-sm mt-1">{errors.deliveryAddress}</p>}
              </div>

              {/* Payment Method */}
              <div className="mb-4">
                <label className="block text-sm font-semibold text-cafe-dark mb-2">
                  <CreditCard className="inline w-4 h-4 mr-2" />
                  Payment Method <span className="text-red-500">*</span>
                </label>
                <select
                  name="paymentMethod"
                  value={formData.paymentMethod}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-lg"
                >
                  <option value="Cash">Cash on Delivery</option>
                  <option value="Card">Credit/Debit Card</option>
                  <option value="UPI">UPI</option>
                  <option value="Wallet">Digital Wallet</option>
                </select>
              </div>

              {/* Special Instructions */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-cafe-dark mb-2">
                  Special Instructions (Optional)
                </label>
                <textarea
                  name="specialInstructions"
                  value={formData.specialInstructions}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full p-3 border border-gray-300 rounded-lg"
                  placeholder="Any special requests or instructions for your order..."
                />
              </div>

              <button
                type="submit"
                disabled={loading || items.length === 0}
                className="w-full bg-cafe-brown text-white py-4 rounded-lg font-bold text-lg hover:bg-cafe-dark transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Placing Order...' : `Place Order - ₹${getTotal().toFixed(2)}`}
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-8">
              <h2 className="text-2xl font-bold text-cafe-dark mb-4">Order Summary</h2>

              {items.length === 0 ? (
                <p className="text-gray-500 text-center py-8">Your cart is empty</p>
              ) : (
                <>
                  {/* Product Details with Images */}
                  <div className="space-y-4 mb-4 max-h-96 overflow-y-auto">
                    {items.map((item, index) => (
                      <div key={index} className="border-b pb-4">
                        <div className="flex gap-3">
                          {/* Product Image */}
                          <div className="w-20 h-20 rounded-lg overflow-hidden bg-cafe-cream flex-shrink-0">
                            {item.product.image ? (
                              <img 
                                src={item.product.image} 
                                alt={item.product.name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-cafe-brown text-2xl">
                                ☕
                              </div>
                            )}
                          </div>
                          
                          {/* Product Info */}
                          <div className="flex-1">
                            <div className="flex justify-between items-start mb-1">
                              <div>
                                <h4 className="font-bold text-sm">{item.product.name}</h4>
                                <p className="text-xs text-gray-500 line-clamp-2 mt-1">
                                  {item.product.description}
                                </p>
                              </div>
                            </div>
                            
                            <div className="flex justify-between items-end mt-2">
                              <div>
                                <div className="text-xs text-gray-600">
                                  Qty: {item.quantity}
                                </div>
                                {Object.keys(item.customizations).length > 0 && (
                                  <div className="text-xs text-gray-500 mt-1">
                                    {Object.entries(item.customizations).map(([key, value]) => (
                                      <div key={key}>
                                        {key}: {value}
                                      </div>
                                    ))}
                                  </div>
                                )}
                              </div>
                              <span className="font-bold text-cafe-brown">
                                ₹{(item.price * item.quantity).toFixed(2)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Estimated Delivery Time */}
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 mb-4">
                    <div className="flex items-start gap-2">
                      <Clock className="w-4 h-4 text-amber-600 mt-0.5" />
                      <div className="flex-1">
                        <p className="text-xs font-semibold text-amber-900">Estimated Delivery</p>
                        <p className="text-xs text-amber-700">30-45 minutes</p>
                      </div>
                    </div>
                  </div>

                  {/* Order Info */}
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
                    <div className="flex items-start gap-2">
                      <Package className="w-4 h-4 text-blue-600 mt-0.5" />
                      <div className="flex-1">
                        <p className="text-xs font-semibold text-blue-900">Fresh & Hot</p>
                        <p className="text-xs text-blue-700">Your order will be prepared fresh</p>
                      </div>
                    </div>
                  </div>

                  {/* Price Breakdown */}
                  <div className="border-t pt-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-600">Subtotal ({items.reduce((sum, item) => sum + item.quantity, 0)} items):</span>
                      <span className="font-semibold">₹{getTotal().toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-600 flex items-center gap-1">
                        <Truck className="w-3 h-3" />
                        Delivery Fee:
                      </span>
                      <span className="font-semibold text-green-600">Free</span>
                    </div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-600">Tax (8%):</span>
                      <span className="font-semibold">₹{(getTotal() * 0.08).toFixed(2)}</span>
                    </div>
                    <div className="border-t pt-3 mt-3">
                      <div className="flex justify-between items-center">
                        <span className="text-xl font-bold text-cafe-dark">Total:</span>
                        <span className="text-2xl font-bold text-cafe-brown">₹{(getTotal() * 1.08).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Additional Info */}
                  <div className="mt-4 pt-4 border-t">
                    <p className="text-xs text-gray-500 text-center">
                      By placing this order, you agree to our terms and conditions
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
    </ProtectedRoute>
  );
}
