'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import { ShoppingCart, Coffee, LogOut, User } from 'lucide-react';

export default function Navbar() {
  const router = useRouter();
  const { toggleCart, getItemCount } = useCartStore();
  const { user, isAuthenticated, logout } = useAuthStore();
  const itemCount = getItemCount();

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <nav className="bg-cafe-brown text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2 text-2xl font-bold">
            <Coffee className="w-8 h-8" />
            <span>Cafe Delight</span>
          </Link>
          
          <div className="flex items-center space-x-6">
            <Link href="/" className="hover:text-cafe-cream transition">
              Home
            </Link>
            
            {isAuthenticated ? (
              <>
                <Link href="/menu" className="hover:text-cafe-cream transition">
                  Menu
                </Link>
                <Link href="/orders" className="hover:text-cafe-cream transition">
                  My Orders
                </Link>
                {(user?.role === 'admin' || user?.role === 'kitchen') && (
                  <Link href="/kitchen" className="hover:text-cafe-cream transition">
                    Kitchen Board
                  </Link>
                )}
                {user?.role === 'admin' && (
                  <Link href="/admin" className="hover:text-cafe-cream transition">
                    Admin
                  </Link>
                )}
                
                <button
                  onClick={toggleCart}
                  className="relative p-2 hover:bg-cafe-dark rounded-lg transition"
                >
                  <ShoppingCart className="w-6 h-6" />
                  {itemCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {itemCount}
                    </span>
                  )}
                </button>

                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-2">
                    <User className="w-5 h-5" />
                    <span className="text-sm">{user?.username}</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-1 px-3 py-2 bg-cafe-dark hover:bg-red-600 rounded-lg transition"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link href="/login" className="px-4 py-2 hover:text-cafe-cream transition">
                  Login
                </Link>
                <Link href="/register" className="px-4 py-2 bg-white text-cafe-brown rounded-lg hover:bg-cafe-cream transition">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

