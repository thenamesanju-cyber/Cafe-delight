'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Cart from '@/components/Cart';
import ProtectedRoute from '@/components/ProtectedRoute';
import { getCustomerOrders } from '@/lib/api';
import { Clock, CheckCircle, XCircle } from 'lucide-react';

export default function OrdersPage() {
  const searchParams = useSearchParams();
  const [orders, setOrders] = useState<any[]>([]);
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [initialLoad, setInitialLoad] = useState(true);

  // Auto-fetch orders when coming from success page with email
  useEffect(() => {
    const emailParam = searchParams.get('email');
    if (emailParam && initialLoad) {
      setEmail(emailParam);
      fetchOrders(emailParam);
      setInitialLoad(false);
    }
  }, [searchParams, initialLoad]);

  const fetchOrders = async (emailToSearch: string) => {
    if (!emailToSearch.trim()) {
      return;
    }
    setLoading(true);
    try {
      const data = await getCustomerOrders(emailToSearch);
      setOrders(data);
    } catch (error) {
      console.error('Error fetching orders:', error);
      alert('Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!email.trim()) {
      alert('Please enter your email');
      return;
    }
    fetchOrders(email);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Ready':
      case 'Completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'Cancelled':
        return <XCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Clock className="w-5 h-5 text-yellow-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'Preparing':
        return 'bg-blue-100 text-blue-800';
      case 'Ready':
        return 'bg-green-100 text-green-800';
      case 'Completed':
        return 'bg-gray-100 text-gray-800';
      case 'Cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-cafe-cream">
        <Navbar />
        <Cart />

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-center mb-8 text-cafe-dark">My Orders</h1>

        <div className="max-w-2xl mx-auto mb-8">
          <div className="flex gap-4">
            <input
              type="email"
              placeholder="Enter your email to view orders"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              className="flex-1 p-3 border rounded-lg"
            />
            <button
              onClick={handleSearch}
              disabled={loading}
              className="bg-cafe-brown text-white px-6 py-3 rounded-lg font-semibold hover:bg-cafe-dark transition disabled:opacity-50"
            >
              {loading ? 'Loading...' : 'Search'}
            </button>
          </div>
        </div>

        {orders.length > 0 ? (
          <div className="max-w-4xl mx-auto space-y-4">
            {orders.map((order) => (
              <div
                key={order._id}
                className="bg-white rounded-lg shadow-lg p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-cafe-dark">
                      Order #{order.orderNumber}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {new Date(order.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {getStatusIcon(order.status)}
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(
                        order.status
                      )}`}
                    >
                      {order.status}
                    </span>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <h4 className="font-semibold mb-4">Order Items:</h4>
                  <div className="space-y-3">
                    {order.items.map((item: any, index: number) => (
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
                        
                        {/* Product Details */}
                        <div className="flex-1">
                          <div className="flex justify-between items-start">
                            <div>
                              <span className="font-semibold text-cafe-dark">{item.product?.name || 'Product'}</span>
                              <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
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
                            <div className="text-right">
                              <p className="font-bold text-cafe-brown">
                                ₹{(item.price * item.quantity).toFixed(2)}
                              </p>
                              <p className="text-xs text-gray-500">
                                ₹{item.price.toFixed(2)} each
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t pt-4 mt-4 flex justify-between items-center">
                  <span className="text-lg font-semibold">Total:</span>
                  <span className="text-xl font-bold text-cafe-brown">
                    ₹{order.totalAmount.toFixed(2)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : email && !loading ? (
          <div className="text-center text-gray-500 py-12">
            No orders found for this email
          </div>
        ) : null}
      </div>
    </div>
    </ProtectedRoute>
  );
}

