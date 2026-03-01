import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5002/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const authStorage = localStorage.getItem('auth-storage');
    if (authStorage) {
      const { state } = JSON.parse(authStorage);
      if (state?.token) {
        config.headers.Authorization = `Bearer ${state.token}`;
      }
    }
  }
  return config;
});

// Products
export const getProducts = (category?: string) => {
  const url = category ? `/products?category=${category}` : '/products';
  return api.get(url).then(res => res.data).catch(error => {
    console.error('Error fetching products:', error);
    throw error;
  });
};

export const getFeaturedProducts = () => {
  return api.get('/products/featured').then(res => res.data).catch(error => {
    console.error('Error fetching featured products:', error);
    throw error;
  });
};

export const getProduct = (id: string) => {
  return api.get(`/products/${id}`).then(res => res.data).catch(error => {
    console.error('Error fetching product:', error);
    throw error;
  });
};

export const createProduct = (data: any) => {
  return api.post('/products', data).then(res => res.data);
};

export const updateProduct = (id: string, data: any) => {
  return api.put(`/products/${id}`, data).then(res => res.data);
};

export const deleteProduct = (id: string) => {
  return api.delete(`/products/${id}`).then(res => res.data);
};

export const findOrCreateProduct = (data: any) => {
  return api.post('/products/find-or-create', data).then(res => res.data);
};

// Orders
export const getOrders = (status?: string) => {
  const url = status ? `/orders?status=${status}` : '/orders';
  return api.get(url).then(res => res.data);
};

export const getCustomerOrders = (email: string) => {
  return api.get(`/orders/customer/${email}`).then(res => res.data);
};

export const getOrder = (id: string) => {
  return api.get(`/orders/${id}`).then(res => res.data);
};

export const createOrder = (data: any) => {
  return api.post('/orders', data).then(res => res.data);
};

export const updateOrderStatus = (id: string, status: string) => {
  return api.patch(`/orders/${id}/status`, { status }).then(res => res.data);
};

export const updatePaymentStatus = (id: string, paymentStatus: string) => {
  return api.patch(`/orders/${id}/payment`, { paymentStatus }).then(res => res.data);
};

// Auth
export const login = (email: string, password: string) => {
  return api.post('/auth/login', { email, password }).then(res => res.data);
};

export const register = (username: string, email: string, password: string, role?: string) => {
  return api.post('/auth/register', { username, email, password, role }).then(res => res.data);
};

export default api;

