'use client';

import { useCartStore } from '@/store/cartStore';
import { X, Plus, Minus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { createOrder } from '@/lib/api';

export default function Cart() {
  const { 
    items, 
    isOpen, 
    closeCart, 
    updateQuantity, 
    removeItem, 
    clearCart, 
    getTotal 
  } = useCartStore();
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [customerInfo, setCustomerInfo] = useState({ name: '', email: '' });

  const handleCheckout = async () => {
    if (!customerInfo.name || !customerInfo.email) {
      alert('Please enter your name and email');
      return;
    }

    setIsProcessing(true);
    try {
      const orderData = {
        customerName: customerInfo.name,
        customerEmail: customerInfo.email,
        items: items.map(item => ({
          product: item.productId,
          quantity: item.quantity,
          customizations: item.customizations,
          price: item.price,
        })),
        totalAmount: getTotal(),
        paymentStatus: 'Paid', // In production, integrate with payment gateway
      };

      await createOrder(orderData);
      clearCart();
      setCustomerInfo({ name: '', email: '' });
      alert('Order placed successfully!');
      closeCart();
    } catch (error) {
      console.error('Checkout error:', error);
      alert('Failed to place order. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-40"
        onClick={closeCart}
      />
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-xl z-50 flex flex-col">
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-2xl font-bold text-cafe-dark">Cart</h2>
          <button onClick={closeCart} className="p-2 hover:bg-gray-100 rounded">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <div className="text-center text-gray-500 mt-8">
              Your cart is empty
            </div>
          ) : (
            <>
              {items.map((item, index) => (
                <div key={index} className="mb-4 p-4 border rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-1">
                      <h3 className="font-semibold">{item.product.name}</h3>
                      {Object.keys(item.customizations).length > 0 && (
                        <div className="text-sm text-gray-600 mt-1">
                          {Object.entries(item.customizations).map(([key, value]) => (
                            <div key={key}>
                              <span className="capitalize">{key}:</span> {value}
                            </div>
                          ))}
                        </div>
                      )}
                      <p className="text-cafe-brown font-semibold mt-1">
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                    <button
                      onClick={() => removeItem(item.productId, item.customizations)}
                      className="p-1 text-red-500 hover:bg-red-50 rounded"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <div className="flex items-center space-x-3 mt-2">
                    <button
                      onClick={() => updateQuantity(
                        item.productId, 
                        item.customizations, 
                        item.quantity - 1
                      )}
                      className="p-1 border rounded hover:bg-gray-100"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-8 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(
                        item.productId, 
                        item.customizations, 
                        item.quantity + 1
                      )}
                      className="p-1 border rounded hover:bg-gray-100"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t p-4 space-y-4">
            <div className="flex justify-between text-xl font-bold">
              <span>Total:</span>
              <span className="text-cafe-brown">₹{getTotal().toFixed(2)}</span>
            </div>
            
            <div className="space-y-2">
              <input
                type="text"
                placeholder="Your Name"
                value={customerInfo.name}
                onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                className="w-full p-2 border rounded"
              />
              <input
                type="email"
                placeholder="Your Email"
                value={customerInfo.email}
                onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                className="w-full p-2 border rounded"
              />
            </div>
            
            <button
              onClick={handleCheckout}
              disabled={isProcessing}
              className="w-full bg-cafe-brown text-white py-3 rounded-lg font-semibold hover:bg-cafe-dark transition disabled:opacity-50"
            >
              {isProcessing ? 'Processing...' : 'Checkout'}
            </button>
          </div>
        )}
      </div>
    </>
  );
}

