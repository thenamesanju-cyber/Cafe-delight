'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Cart from '@/components/Cart';
import { getFeaturedProducts } from '@/lib/api';
import { useAuthStore } from '@/store/authStore';
import { Coffee, Clock, Award } from 'lucide-react';

export default function Home() {
  const router = useRouter();
  const [featuredProducts, setFeaturedProducts] = useState<any[]>([]);
  const { isAuthenticated } = useAuthStore();

  // Redirect to menu if already logged in
  useEffect(() => {
    if (isAuthenticated) {
      router.push('/menu');
    }
  }, [isAuthenticated, router]);

  useEffect(() => {
    getFeaturedProducts()
      .then(setFeaturedProducts)
      .catch((error) => {
        console.error('Error fetching featured products:', error);
        setFeaturedProducts([]);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-cafe-cream to-white">
      <Navbar />
      <Cart />

      {/* Hero Section */}
      <section className="bg-cafe-brown text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Welcome to Cafe Delight</h1>
          <p className="text-xl mb-8 text-cafe-cream">
            Experience the finest coffee and pastries in town
          </p>
          <Link
            href="/menu"
            className="inline-block bg-white text-cafe-brown px-8 py-3 rounded-lg font-semibold hover:bg-cafe-cream transition"
          >
            Browse Menu
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <Coffee className="w-12 h-12 mx-auto mb-4 text-cafe-brown" />
              <h3 className="text-xl font-semibold mb-2">Premium Coffee</h3>
              <p className="text-gray-600">
                Handcrafted with the finest beans from around the world
              </p>
            </div>
            <div className="text-center p-6">
              <Clock className="w-12 h-12 mx-auto mb-4 text-cafe-brown" />
              <h3 className="text-xl font-semibold mb-2">Fast Service</h3>
              <p className="text-gray-600">
                Quick preparation and real-time order tracking
              </p>
            </div>
            <div className="text-center p-6">
              <Award className="w-12 h-12 mx-auto mb-4 text-cafe-brown" />
              <h3 className="text-xl font-semibold mb-2">Quality Assured</h3>
              <p className="text-gray-600">
                Fresh ingredients and consistent quality every time
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-cafe-dark">
            Featured Products
          </h2>
          {featuredProducts.length > 0 ? (
            <div className="grid md:grid-cols-3 gap-6">
              {featuredProducts.map((product) => (
                <Link
                  key={product._id}
                  href={`/menu?product=${product._id}`}
                  className="bg-white border rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition"
                >
                  <div className="h-48 bg-cafe-cream flex items-center justify-center">
                    {product.image ? (
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    ) : (
                      <Coffee className="w-16 h-16 text-cafe-brown" />
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                    <p className="text-gray-600 text-sm mb-2">{product.description}</p>
                    <p className="text-cafe-brown font-bold text-lg">
                      ₹{product.price.toFixed(2)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500">No featured products available</p>
          )}
        </div>
      </section>
    </div>
  );
}

