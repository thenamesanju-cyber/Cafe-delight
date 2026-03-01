'use client';

import { useState } from 'react';
import useSWR from 'swr';
import Navbar from '@/components/Navbar';
import Cart from '@/components/Cart';
import ProtectedRoute from '@/components/ProtectedRoute';
import { getOrders, updateOrderStatus } from '@/lib/api';
import { Clock, ChefHat } from 'lucide-react';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const fetcher = (url: string) => fetch(url).then(res => {
  if (!res.ok) {
    throw new Error('Failed to fetch orders');
  }
  return res.json();
});

export default function KitchenPage() {
  const [updatingOrderId, setUpdatingOrderId] = useState<string | null>(null);
  
  // Poll every 5 seconds
  const { data: orders, error, mutate } = useSWR(
    `${API_URL}/orders`,
    fetcher,
    {
      refreshInterval: 5000,
      revalidateOnFocus: true,
    }
  );

  const handleStatusChange = async (orderId: string, newStatus: string) => {
    setUpdatingOrderId(orderId);
    try {
      await updateOrderStatus(orderId, newStatus);
      mutate(); // Refresh the data
    } catch (error) {
      console.error('Error updating order status:', error);
      alert('Failed to update order status');
    } finally {
      setUpdatingOrderId(null);
    }
  };

  const pendingOrders = orders?.filter((o: any) => 
    ['Pending', 'Preparing'].includes(o.status)
  ) || [];

  const readyOrders = orders?.filter((o: any) => o.status === 'Ready') || [];

  if (error) {
    return (
      <ProtectedRoute allowedRoles={['admin', 'kitchen']}>
        <div className="min-h-screen bg-cafe-cream">
          <Navbar />
          <Cart />
          <div className="container mx-auto px-4 py-8 text-center">
            <p className="text-red-500">Error loading orders. Please check if the backend is running.</p>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute allowedRoles={['admin', 'kitchen']}>
      <div className="min-h-screen bg-cafe-cream">
        <Navbar />
        <Cart />

      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center mb-8">
          <ChefHat className="w-8 h-8 text-cafe-brown mr-3" />
          <h1 className="text-4xl font-bold text-cafe-dark">Live Kitchen Board</h1>
        </div>

        <div className="mb-4 text-center text-gray-600">
          <Clock className="w-4 h-4 inline mr-2" />
          Auto-refreshing every 5 seconds
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Pending/Preparing Orders */}
          <div>
            <h2 className="text-2xl font-semibold mb-4 text-cafe-dark">
              In Progress ({pendingOrders.length})
            </h2>
            <div className="space-y-4">
              {pendingOrders.length > 0 ? (
                pendingOrders.map((order: any) => (
                  <OrderCard
                    key={order._id}
                    order={order}
                    onStatusChange={handleStatusChange}
                    isUpdating={updatingOrderId === order._id}
                  />
                ))
              ) : (
                <div className="bg-white rounded-lg p-8 text-center text-gray-500">
                  No orders in progress
                </div>
              )}
            </div>
          </div>

          {/* Ready Orders */}
          <div>
            <h2 className="text-2xl font-semibold mb-4 text-cafe-dark">
              Ready for Pickup ({readyOrders.length})
            </h2>
            <div className="space-y-4">
              {readyOrders.length > 0 ? (
                readyOrders.map((order: any) => (
                  <OrderCard
                    key={order._id}
                    order={order}
                    onStatusChange={handleStatusChange}
                    isUpdating={updatingOrderId === order._id}
                  />
                ))
              ) : (
                <div className="bg-white rounded-lg p-8 text-center text-gray-500">
                  No orders ready
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
    </ProtectedRoute>
  );
}

function OrderCard({ order, onStatusChange, isUpdating }: any) {
  const statusOptions = ['Pending', 'Preparing', 'Ready', 'Completed'];

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-cafe-dark">
            Order #{order.orderNumber}
          </h3>
          <p className="text-sm text-gray-600">
            {order.customerName} • {new Date(order.createdAt).toLocaleTimeString()}
          </p>
        </div>
        <select
          value={order.status}
          onChange={(e) => onStatusChange(order._id, e.target.value)}
          disabled={isUpdating}
          className={`px-3 py-2 rounded-lg border font-semibold ${
            order.status === 'Pending'
              ? 'bg-yellow-100 text-yellow-800'
              : order.status === 'Preparing'
              ? 'bg-blue-100 text-blue-800'
              : order.status === 'Ready'
              ? 'bg-green-100 text-green-800'
              : 'bg-gray-100 text-gray-800'
          }`}
        >
          {statusOptions.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      <div className="border-t pt-4">
        <h4 className="font-semibold mb-2 text-sm">Items:</h4>
        <ul className="space-y-1">
          {order.items?.map((item: any, index: number) => (
            <li key={index} className="text-sm flex justify-between">
              <div>
                <span>{item.product?.name || 'Product'}</span>
                <span className="text-gray-600 ml-2">x{item.quantity}</span>
                {item.customizations && Object.keys(item.customizations).length > 0 && (
                  <div className="text-xs text-gray-500 ml-4">
                    {Object.entries(item.customizations).map(([key, value]) => (
                      <span key={key}>
                        {key}: {value as string}{' '}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t pt-4 mt-4 flex justify-between items-center">
        <span className="text-sm font-semibold">Total:</span>
        <span className="text-lg font-bold text-cafe-brown">
          ₹{order.totalAmount.toFixed(2)}
        </span>
      </div>

      {isUpdating && (
        <div className="mt-4 text-center text-sm text-gray-500">
          Updating...
        </div>
      )}
    </div>
  );
}

