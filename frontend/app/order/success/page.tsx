'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CheckCircle, Package, Clock, Home, Receipt, ShoppingBag } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { getOrder } from '@/lib/api';

export default function OrderSuccessPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [orderId, setOrderId] = useState('');
  const [orderNumber, setOrderNumber] = useState('');
  const [orderTotal, setOrderTotal] = useState('0.00');
  const [orderDetails, setOrderDetails] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get order details from URL params
    const id = searchParams.get('orderId') || '';
    const number = searchParams.get('orderNumber') || '';
    const total = searchParams.get('total') || '0.00';
    
    console.log('Success page - orderId:', id);
    console.log('Success page - orderNumber:', number);
    console.log('Success page - total:', total);
    
    setOrderId(id);
    setOrderNumber(number);
    setOrderTotal(total);

    // Fetch complete order details from database
    const fetchOrderDetails = async () => {
      if (id) {
        try {
          const order = await getOrder(id);
          console.log('Fetched order details:', order);
          setOrderDetails(order);
        } catch (error) {
          console.error('Error fetching order details:', error);
        } finally {
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    };

    fetchOrderDetails();

    // Redirect to home if no order ID
    if (!id) {
      console.warn('No order ID found, redirecting to home...');
      setTimeout(() => {
        router.push('/');
      }, 3000);
    }
  }, [searchParams, router]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-cafe-cream via-white to-amber-50">
      <Navbar />
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          {/* Success Animation */}
          <div className="text-center mb-8 animate-fadeIn">
            <div className="inline-block relative">
              <div className="absolute inset-0 bg-green-400 rounded-full animate-ping opacity-25"></div>
              <CheckCircle className="w-24 h-24 text-green-500 mx-auto relative z-10" strokeWidth={2} />
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-green-600 mt-6 mb-3">
              ✓ Order Confirmed! 🎉
            </h1>
            <p className="text-xl text-gray-700">
              Thank you for your order! Your delicious items are being prepared with care.
            </p>
          </div>

          {/* Order Details Card */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 mb-6 animate-fadeIn" style={{ animationDelay: '0.2s' }}>
            <div className="border-b border-gray-200 pb-6 mb-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-green-500 rounded-full p-2">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-green-600">Order Confirmed</h2>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Order Number:</span>
                  <span className="font-bold text-cafe-brown text-lg">
                    {orderNumber || (orderId ? `#${orderId.slice(-8).toUpperCase()}` : 'Processing...')}
                  </span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Order ID:</span>
                  <span className="font-mono text-sm text-gray-500">
                    {orderId ? `#${orderId.slice(-8).toUpperCase()}` : 'Loading...'}
                  </span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Total Amount:</span>
                  <span className="font-bold text-green-600 text-2xl">
                    ₹{orderDetails?.totalAmount?.toFixed(2) || orderTotal || '0.00'}
                  </span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Order Status:</span>
                  <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-semibold">
                    {orderDetails?.status || 'Pending'}
                  </span>
                </div>
              </div>
            </div>

            {/* Order Items Section */}
            {orderDetails && orderDetails.items && orderDetails.items.length > 0 && (
              <div className="border-t pt-6 mt-6">
                <div className="flex items-center gap-2 mb-4">
                  <ShoppingBag className="w-5 h-5 text-cafe-brown" />
                  <h3 className="text-lg font-bold text-cafe-dark">Order Details</h3>
                </div>
                
                <div className="space-y-3">
                  {orderDetails.items.map((item: any, index: number) => (
                    <div key={index} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                      {/* Product Image */}
                      <div className="w-16 h-16 rounded-lg overflow-hidden bg-white flex-shrink-0">
                        {item.product?.image ? (
                          <img 
                            src={item.product.image} 
                            alt={item.product?.name || 'Product'}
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
                        <h4 className="font-semibold text-cafe-dark">
                          {item.product?.name || 'Product'}
                        </h4>
                        <p className="text-sm text-gray-600">
                          Quantity: {item.quantity}
                        </p>
                        {item.customizations && Object.keys(item.customizations).length > 0 && (
                          <div className="text-xs text-gray-500 mt-1">
                            {Object.entries(item.customizations).map(([key, value]) => (
                              <span key={key} className="mr-2">
                                {key}: {value as string}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                      
                      {/* Price */}
                      <div className="text-right">
                        <p className="font-bold text-cafe-brown">
                          ₹{(item.price * item.quantity).toFixed(2)}
                        </p>
                        <p className="text-xs text-gray-500">
                          ₹{item.price.toFixed(2)} each
                        </p>
                      </div>
                    </div>
                  ))}
                  
                  {/* Total */}
                  <div className="border-t pt-3 mt-3">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-lg text-cafe-dark">Total:</span>
                      <span className="font-bold text-2xl text-green-600">
                        ₹{orderDetails.totalAmount?.toFixed(2) || '0.00'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* What's Next Section */}
            <div className="mb-6">
              <h3 className="text-lg font-bold text-cafe-dark mb-4 flex items-center gap-2">
                <Package className="w-5 h-5" />
                What Happens Next?
              </h3>
              
              <div className="space-y-4">
                <div className="flex gap-4 items-start">
                  <div className="bg-green-100 rounded-full p-2 flex-shrink-0">
                    <Receipt className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-cafe-dark">Order Confirmed</h4>
                    <p className="text-sm text-gray-600">
                      We've received your order and sent a confirmation email to your inbox.
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-4 items-start">
                  <div className="bg-blue-100 rounded-full p-2 flex-shrink-0">
                    <Package className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-cafe-dark">Preparing Your Order</h4>
                    <p className="text-sm text-gray-600">
                      Our kitchen team is carefully preparing your delicious items with love and care.
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-4 items-start">
                  <div className="bg-amber-100 rounded-full p-2 flex-shrink-0">
                    <Clock className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-cafe-dark">On the Way</h4>
                    <p className="text-sm text-gray-600">
                      Your order will be delivered fresh to your doorstep within 30-45 minutes.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Delivery Information */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-6 border border-green-200">
              <div className="flex items-center gap-3 mb-2">
                <Clock className="w-6 h-6 text-green-600" />
                <h3 className="font-bold text-green-900 text-lg">Estimated Delivery Time</h3>
              </div>
              <p className="text-green-800 text-xl font-bold">30-45 Minutes</p>
              <p className="text-green-700 text-sm mt-1">
                You'll receive updates as your order progresses
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-fadeIn" style={{ animationDelay: '0.4s' }}>
            <button
              onClick={() => router.push('/')}
              className="bg-cafe-brown text-white px-6 py-4 rounded-lg font-semibold hover:bg-cafe-dark transition flex items-center justify-center gap-2 shadow-lg"
            >
              <Home className="w-5 h-5" />
              Back to Home
            </button>
            
            <button
              onClick={() => {
                const email = orderDetails?.customerEmail || orderDetails?.customerInfo?.email;
                if (email) {
                  router.push(`/orders?email=${encodeURIComponent(email)}`);
                } else {
                  router.push('/orders');
                }
              }}
              className="bg-white text-cafe-brown border-2 border-cafe-brown px-6 py-4 rounded-lg font-semibold hover:bg-cafe-cream transition flex items-center justify-center gap-2 shadow-lg"
            >
              <Receipt className="w-5 h-5" />
              My Orders
            </button>
          </div>

          {/* Additional Information */}
          <div className="mt-8 text-center animate-fadeIn" style={{ animationDelay: '0.6s' }}>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h3 className="font-bold text-blue-900 mb-2">📧 Check Your Email</h3>
              <p className="text-blue-800 text-sm">
                We've sent a detailed order confirmation to your email address. 
                Please check your inbox (and spam folder) for the complete order details.
              </p>
            </div>
          </div>

          {/* Thank You Message */}
          <div className="mt-8 text-center animate-fadeIn" style={{ animationDelay: '0.8s' }}>
            <p className="text-gray-600 text-lg">
              Thank you for choosing our cafe! ☕
            </p>
            <p className="text-gray-500 text-sm mt-2">
              We hope you enjoy your delicious order!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
