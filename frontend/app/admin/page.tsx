'use client';

import { useEffect, useState } from 'react';
import useSWR from 'swr';
import Navbar from '@/components/Navbar';
import Cart from '@/components/Cart';
import ProtectedRoute from '@/components/ProtectedRoute';
import { getProducts, createProduct, updateProduct, deleteProduct } from '@/lib/api';
import { Plus, Edit, Trash2 } from 'lucide-react';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const fetcher = (url: string) => fetch(url).then(res => {
  if (!res.ok) {
    throw new Error('Failed to fetch products');
  }
  return res.json();
});

const CATEGORIES = ['Coffee', 'Tea', 'Cold Drinks', 'Pastries', 'Sandwiches', 'Other'];

export default function AdminPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: 'Coffee',
    image: '',
    featured: false,
    inStock: true,
    customizationOptions: [] as any[],
  });

  const { data: products, mutate } = useSWR(
    `${API_URL}/products`,
    fetcher
  );

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      price: '',
      category: 'Coffee',
      image: '',
      featured: false,
      inStock: true,
      customizationOptions: [],
    });
    setEditingProduct(null);
  };

  const handleOpenModal = (product?: any) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        description: product.description,
        price: product.price.toString(),
        category: product.category,
        image: product.image || '',
        featured: product.featured || false,
        inStock: product.inStock !== false,
        customizationOptions: product.customizationOptions || [],
      });
    } else {
      resetForm();
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    resetForm();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const productData = {
        ...formData,
        price: parseFloat(formData.price),
        customizationOptions: formData.customizationOptions.filter(
          (opt) => opt.name && opt.options.length > 0
        ),
      };

      if (editingProduct) {
        await updateProduct(editingProduct._id, productData);
      } else {
        await createProduct(productData);
      }

      mutate();
      handleCloseModal();
    } catch (error) {
      console.error('Error saving product:', error);
      alert('Failed to save product');
    }
  };

  const handleDelete = async (productId: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return;

    try {
      await deleteProduct(productId);
      mutate();
    } catch (error) {
      console.error('Error deleting product:', error);
      alert('Failed to delete product');
    }
  };

  const addCustomizationOption = () => {
    setFormData({
      ...formData,
      customizationOptions: [
        ...formData.customizationOptions,
        { name: '', options: [''], required: false },
      ],
    });
  };

  const updateCustomizationOption = (index: number, field: string, value: any) => {
    const updated = [...formData.customizationOptions];
    updated[index] = { ...updated[index], [field]: value };
    setFormData({ ...formData, customizationOptions: updated });
  };

  const removeCustomizationOption = (index: number) => {
    setFormData({
      ...formData,
      customizationOptions: formData.customizationOptions.filter((_: any, i: number) => i !== index),
    });
  };

  const addCustomizationOptionValue = (optionIndex: number) => {
    const updated = [...formData.customizationOptions];
    updated[optionIndex].options.push('');
    setFormData({ ...formData, customizationOptions: updated });
  };

  const updateCustomizationOptionValue = (
    optionIndex: number,
    valueIndex: number,
    value: string
  ) => {
    const updated = [...formData.customizationOptions];
    updated[optionIndex].options[valueIndex] = value;
    setFormData({ ...formData, customizationOptions: updated });
  };

  const removeCustomizationOptionValue = (optionIndex: number, valueIndex: number) => {
    const updated = [...formData.customizationOptions];
    updated[optionIndex].options = updated[optionIndex].options.filter(
      (_: string, i: number) => i !== valueIndex
    );
    setFormData({ ...formData, customizationOptions: updated });
  };

  return (
    <ProtectedRoute allowedRoles={['admin']}>
      <div className="min-h-screen bg-cafe-cream">
        <Navbar />
        <Cart />

      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold text-cafe-dark">Menu Management</h1>
          <button
            onClick={() => handleOpenModal()}
            className="bg-cafe-brown text-white px-6 py-3 rounded-lg font-semibold hover:bg-cafe-dark transition flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Add Product
          </button>
        </div>

        {products && products.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product: any) => (
              <div key={product._id} className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="h-48 bg-cafe-cream flex items-center justify-center">
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="text-cafe-brown text-6xl">☕</div>
                  )}
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold">{product.name}</h3>
                      <p className="text-sm text-gray-600 mt-1">{product.category}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleOpenModal(product)}
                        className="p-2 text-blue-500 hover:bg-blue-50 rounded"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(product._id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm mb-2 line-clamp-2">
                    {product.description}
                  </p>
                  <p className="text-cafe-brown font-bold text-lg">
                    ₹{product.price.toFixed(2)}
                  </p>
                  <div className="flex gap-2 mt-2">
                    {product.featured && (
                      <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                        Featured
                      </span>
                    )}
                    {!product.inStock && (
                      <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded">
                        Out of Stock
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-500 py-12">
            No products found. Add your first product!
          </div>
        )}

        {/* Product Modal */}
        {isModalOpen && (
          <>
            <div
              className="fixed inset-0 bg-black bg-opacity-50 z-40"
              onClick={handleCloseModal}
            />
            <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div className="p-6">
                  <h2 className="text-2xl font-bold mb-4 text-cafe-dark">
                    {editingProduct ? 'Edit Product' : 'Add New Product'}
                  </h2>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold mb-1">Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full p-2 border rounded"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold mb-1">Description *</label>
                      <textarea
                        required
                        value={formData.description}
                        onChange={(e) =>
                          setFormData({ ...formData, description: e.target.value })
                        }
                        className="w-full p-2 border rounded"
                        rows={3}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold mb-1">Price *</label>
                        <input
                          type="number"
                          step="0.01"
                          required
                          value={formData.price}
                          onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                          className="w-full p-2 border rounded"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold mb-1">Category *</label>
                        <select
                          value={formData.category}
                          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                          className="w-full p-2 border rounded"
                        >
                          {CATEGORIES.map((cat: string) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold mb-1">Image URL</label>
                      <input
                        type="url"
                        value={formData.image}
                        onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                        className="w-full p-2 border rounded"
                      />
                    </div>

                    <div className="flex gap-4">
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={formData.featured}
                          onChange={(e) =>
                            setFormData({ ...formData, featured: e.target.checked })
                          }
                          className="mr-2"
                        />
                        Featured
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={formData.inStock}
                          onChange={(e) =>
                            setFormData({ ...formData, inStock: e.target.checked })
                          }
                          className="mr-2"
                        />
                        In Stock
                      </label>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label className="block text-sm font-semibold">
                          Customization Options
                        </label>
                        <button
                          type="button"
                          onClick={addCustomizationOption}
                          className="text-sm text-cafe-brown hover:underline"
                        >
                          + Add Option
                        </button>
                      </div>

                      {formData.customizationOptions.map((option: any, optIndex: number) => (
                        <div key={optIndex} className="mb-4 p-4 border rounded">
                          <div className="flex gap-2 mb-2">
                            <input
                              type="text"
                              placeholder="Option name (e.g., Size)"
                              value={option.name}
                              onChange={(e) =>
                                updateCustomizationOption(optIndex, 'name', e.target.value)
                              }
                              className="flex-1 p-2 border rounded"
                            />
                            <label className="flex items-center">
                              <input
                                type="checkbox"
                                checked={option.required || false}
                                onChange={(e) =>
                                  updateCustomizationOption(
                                    optIndex,
                                    'required',
                                    e.target.checked
                                  )
                                }
                                className="mr-1"
                              />
                              Required
                            </label>
                            <button
                              type="button"
                              onClick={() => removeCustomizationOption(optIndex)}
                              className="text-red-500 hover:bg-red-50 p-2 rounded"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="space-y-2">
                            {option.options.map((value: string, valIndex: number) => (
                              <div key={valIndex} className="flex gap-2">
                                <input
                                  type="text"
                                  placeholder="Option value (e.g., Small)"
                                  value={value}
                                  onChange={(e) =>
                                    updateCustomizationOptionValue(
                                      optIndex,
                                      valIndex,
                                      e.target.value
                                    )
                                  }
                                  className="flex-1 p-2 border rounded"
                                />
                                {option.options.length > 1 && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      removeCustomizationOptionValue(optIndex, valIndex)
                                    }
                                    className="text-red-500 hover:bg-red-50 p-2 rounded"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                )}
                              </div>
                            ))}
                            <button
                              type="button"
                              onClick={() => addCustomizationOptionValue(optIndex)}
                              className="text-sm text-cafe-brown hover:underline"
                            >
                              + Add Value
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-4 pt-4">
                      <button
                        type="submit"
                        className="flex-1 bg-cafe-brown text-white py-3 rounded-lg font-semibold hover:bg-cafe-dark transition"
                      >
                        {editingProduct ? 'Update Product' : 'Create Product'}
                      </button>
                      <button
                        type="button"
                        onClick={handleCloseModal}
                        className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
    </ProtectedRoute>
  );
}

