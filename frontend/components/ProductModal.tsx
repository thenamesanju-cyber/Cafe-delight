'use client';

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { getProduct } from '@/lib/api';

interface ProductModalProps {
  productId: string | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProductModal({ productId, isOpen, onClose }: ProductModalProps) {
  const [product, setProduct] = useState<any>(null);
  const [customizations, setCustomizations] = useState<Record<string, string>>({});
  const [quantity, setQuantity] = useState(1);
  const { addItem, openCart } = useCartStore();

  useEffect(() => {
    if (productId && isOpen) {
      getProduct(productId).then(setProduct);
      setCustomizations({});
      setQuantity(1);
    }
  }, [productId, isOpen]);

  const handleCustomizationChange = (optionName: string, value: string) => {
    setCustomizations(prev => ({
      ...prev,
      [optionName]: value,
    }));
  };

  const handleAddToCart = () => {
    if (!product) return;

    // Check if all required customizations are filled
    const requiredOptions = product.customizationOptions?.filter((opt: any) => opt.required) || [];
    const missingRequired = requiredOptions.some((opt: any) => !customizations[opt.name]);

    if (missingRequired) {
      alert('Please select all required options');
      return;
    }

    addItem({
      productId: product._id,
      product,
      quantity,
      customizations,
      price: product.price,
    });

    openCart();
    onClose();
  };

  if (!isOpen || !product) return null;

  return (
    <>
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-40"
        onClick={onClose}
      />
      <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="relative">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 z-10"
            >
              <X className="w-6 h-6" />
            </button>
            
            <div className="p-6">
              <h2 className="text-3xl font-bold text-cafe-dark mb-2">{product.name}</h2>
              <p className="text-gray-600 mb-4">{product.description}</p>
              <p className="text-2xl font-semibold text-cafe-brown mb-6">
                ₹{product.price.toFixed(2)}
              </p>

              {product.customizationOptions && product.customizationOptions.length > 0 && (
                <div className="space-y-4 mb-6">
                  {product.customizationOptions.map((option: any) => (
                    <div key={option.name}>
                      <label className="block text-sm font-semibold text-cafe-dark mb-2">
                        {option.name}
                        {option.required && <span className="text-red-500 ml-1">*</span>}
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {option.options.map((opt: string) => (
                          <button
                            key={opt}
                            onClick={() => handleCustomizationChange(option.name, opt)}
                            className={`p-3 border rounded-lg text-left transition ${
                              customizations[option.name] === opt
                                ? 'border-cafe-brown bg-cafe-cream'
                                : 'border-gray-300 hover:border-cafe-brown'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex items-center justify-between mb-6">
                <label className="text-sm font-semibold text-cafe-dark">Quantity:</label>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 border rounded hover:bg-gray-100"
                  >
                    -
                  </button>
                  <span className="w-8 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 border rounded hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                onClick={handleAddToCart}
                className="w-full bg-cafe-brown text-white py-3 rounded-lg font-semibold hover:bg-cafe-dark transition"
              >
                Add to Cart - ₹{(product.price * quantity).toFixed(2)}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

