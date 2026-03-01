'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Cart from '@/components/Cart';
import ProductModal from '@/components/ProductModal';
import ProtectedRoute from '@/components/ProtectedRoute';
import { getProducts, findOrCreateProduct } from '@/lib/api';
import { useCartStore } from '@/store/cartStore';
import { ShoppingCart, ShoppingBag } from 'lucide-react';

const CATEGORIES = ['All', 'Coffee', 'Tea', 'Cold Drinks', 'Pastries', 'Sandwiches', 'Other'];


// Coffee types with images for the visual display
const COFFEE_TYPES = [
  {
    name: 'Espresso',
    image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400',
    description: 'Strong and concentrated coffee',
    price: 102.50
  },
  {
    name: 'Cappuccino',
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400',
    description: 'Espresso with steamed milk foam',
    price: 154.00
  },
  {
    name: 'Latte',
    image: 'https://images.unsplash.com/photo-1561047029-3000c68339ca?w=400',
    description: 'Espresso with lots of steamed milk',
    price: 204.50
  },
  {
    name: 'Mocha',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
    description: 'Coffee with chocolate and steamed milk',
    price: 94.75
  },
  {
    name: 'Americano',
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400',
    description: 'Espresso diluted with hot water',
    price: 53.00
  },
  {
    name: 'Macchiato',
    image: 'https://images.unsplash.com/photo-1459755486867-b55449bb39ff?w=400',
    description: 'Espresso with a small amount of milk',
    price: 103.75
  }
];

// Tea types with images for the visual display
const TEA_TYPES = [
  {
    name: 'Green Tea',
    image: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400&auto=format&fit=crop',
    description: 'Refreshing and healthy green tea',
    price: 153.00
  },
  {
    name: 'Chai Tea',
    image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400&auto=format&fit=crop',
    description: 'Spiced chai tea latte',
    price: 204.50
  },
  {
    name: 'Black Tea',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=400&auto=format&fit=crop',
    description: 'Classic bold black tea',
    price: 92.50
  },
  {
    name: 'Earl Grey',
    image: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=400&auto=format&fit=crop',
    description: 'Aromatic bergamot-infused tea',
    price: 53.50
  },
  {
    name: 'Herbal Tea',
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&auto=format&fit=crop',
    description: 'Caffeine-free herbal infusion',
    price: 103.25
  },
  {
    name: 'Oolong Tea',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&auto=format&fit=crop',
    description: 'Traditional Chinese oolong',
    price: 154.00
  }
];

// Cold Drinks types with images for the visual display
const COLD_DRINKS_TYPES = [
  {
    name: 'Iced Coffee',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=400&auto=format&fit=crop',
    description: 'Chilled coffee over ice',
    price: 203.50
  },
  {
    name: 'Cold Brew',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&auto=format&fit=crop',
    description: 'Smooth cold-brewed coffee',
    price: 94.00
  },
  {
    name: 'Smoothie',
    image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=400&auto=format&fit=crop',
    description: 'Fresh fruit smoothie',
    price: 55.00
  },
  {
    name: 'Lemonade',
    image: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400&auto=format&fit=crop',
    description: 'Fresh squeezed lemonade',
    price: 103.75
  },
  {
    name: 'Milkshake',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&auto=format&fit=crop',
    description: 'Creamy vanilla milkshake',
    price: 154.50
  },
  {
    name: 'Fresh Juice',
    image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&auto=format&fit=crop',
    description: 'Freshly squeezed orange juice',
    price: 204.25
  }
];

// Pastries types with images for the visual display
const PASTRIES_TYPES = [
  {
    name: 'Croissant',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&auto=format&fit=crop',
    description: 'Buttery, flaky croissant',
    price: 93.00
  },
  {
    name: 'Blueberry Muffin',
    image: 'https://images.unsplash.com/photo-1587668178277-295251f900ce?w=400&auto=format&fit=crop',
    description: 'Fresh baked blueberry muffin',
    price: 53.50
  },
  {
    name: 'Chocolate Chip Cookie',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&auto=format&fit=crop',
    description: 'Chewy chocolate chip cookie',
    price: 102.50
  },
  {
    name: 'Cinnamon Roll',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&auto=format&fit=crop',
    description: 'Sweet cinnamon roll with icing',
    price: 154.00
  },
  {
    name: 'Brownie',
    image: 'https://images.unsplash.com/photo-1607920591413-4ec007e70023?w=400&auto=format&fit=crop',
    description: 'Rich chocolate brownie',
    price: 203.25
  },
  {
    name: 'Danish Pastry',
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&auto=format&fit=crop',
    description: 'Flaky fruit-filled danish',
    price: 93.75
  }
];

// Sandwiches types with images for the visual display
const SANDWICHES_TYPES = [
  {
    name: 'BLT Sandwich',
    image: 'https://images.unsplash.com/photo-1481070414801-51b21d9e8305?w=400&auto=format&fit=crop',
    description: 'Bacon, lettuce, and tomato',
    price: 58.00
  },
  {
    name: 'Turkey Club',
    image: 'https://images.unsplash.com/photo-1619894527920-965f131a2c6e?w=400&auto=format&fit=crop',
    description: 'Triple-decker turkey sandwich',
    price: 109.50
  },
  {
    name: 'Grilled Cheese',
    image: 'https://images.unsplash.com/photo-1528736235302-52922df5c122?w=400&auto=format&fit=crop',
    description: 'Melted cheese on toasted bread',
    price: 156.50
  },
  {
    name: 'Chicken Salad Sandwich',
    image: 'https://images.unsplash.com/photo-1550507992-eb63ffee0847?w=400&auto=format&fit=crop',
    description: 'Chicken salad on fresh bread',
    price: 208.50
  },
  {
    name: 'Veggie Sandwich',
    image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400&auto=format&fit=crop',
    description: 'Fresh vegetables and hummus',
    price: 97.50
  },
  {
    name: 'Ham & Cheese',
    image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=400&auto=format&fit=crop',
    description: 'Classic ham and cheese',
    price: 57.00
  }
];

// Other items with images for the visual display
const OTHER_TYPES = [
  {
    name: 'Salad Bowl',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&auto=format&fit=crop',
    description: 'Fresh mixed greens salad',
    price: 107.00
  },
  {
    name: 'Soup of the Day',
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&auto=format&fit=crop',
    description: 'Homemade daily soup',
    price: 155.50
  },
  {
    name: 'Bagel',
    image: 'https://images.unsplash.com/photo-1551106652-a5bcf4b29a50?w=400&auto=format&fit=crop',
    description: 'Fresh bagel with cream cheese',
    price: 203.50
  },
  {
    name: 'Fruit Cup',
    image: 'https://images.unsplash.com/photo-1564093497595-593b96d80180?w=400&auto=format&fit=crop',
    description: 'Seasonal fresh fruit',
    price: 94.50
  },
  {
    name: 'Yogurt Parfait',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&auto=format&fit=crop',
    description: 'Yogurt with granola and berries',
    price: 55.00
  },
  {
    name: 'Wrap',
    image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&auto=format&fit=crop',
    description: 'Chicken caesar wrap',
    price: 108.00
  }
];

// Combined array of all hardcoded products for the "All" category
const ALL_PRODUCTS = [
  ...COFFEE_TYPES.map(item => ({ ...item, category: 'Coffee' })),
  ...TEA_TYPES.map(item => ({ ...item, category: 'Tea' })),
  ...COLD_DRINKS_TYPES.map(item => ({ ...item, category: 'Cold Drinks' })),
  ...PASTRIES_TYPES.map(item => ({ ...item, category: 'Pastries' })),
  ...SANDWICHES_TYPES.map(item => ({ ...item, category: 'Sandwiches' })),
  ...OTHER_TYPES.map(item => ({ ...item, category: 'Other' }))
];

export default function MenuPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [products, setProducts] = useState<any[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { addItem, openCart } = useCartStore();

  useEffect(() => {
    getProducts().then((data) => {
      setProducts(data);
      setFilteredProducts(data);
    }).catch((error) => {
      console.error('Error fetching products:', error);
    });
  }, []);

  useEffect(() => {
    const productId = searchParams.get('product');
    if (productId) {
      setSelectedProductId(productId);
      setIsModalOpen(true);
    }
  }, [searchParams]);

  useEffect(() => {
    if (selectedCategory === 'All') {
      setFilteredProducts(products);
    } else {
      getProducts(selectedCategory).then(setFilteredProducts).catch((error) => {
        console.error('Error fetching filtered products:', error);
      });
    }
  }, [selectedCategory, products]);

  const handleProductClick = (productId: string) => {
    setSelectedProductId(productId);
    setIsModalOpen(true);
  };

  // Universal function to handle add to cart for any category
  const handleUniversalAddToCart = async (item: any, category: string) => {
    try {
      // First, create or find the product in database
      const dbProduct = await findOrCreateProduct({
        name: item.name,
        category: category,
        price: item.price,
        description: item.description,
        image: item.image
      });
      
      // Add to cart with the database product ID
      addItem({
        productId: dbProduct._id,
        product: dbProduct,
        quantity: 1,
        customizations: {},
        price: dbProduct.price,
      });
      openCart();
    } catch (error) {
      console.error('Error adding to cart:', error);
      alert('Failed to add item to cart. Please try again.');
    }
  };

  // Universal function to handle order now for any category
  const handleUniversalOrderNow = async (item: any, category: string) => {
    try {
      // First, create or find the product in database
      const dbProduct = await findOrCreateProduct({
        name: item.name,
        category: category,
        price: item.price,
        description: item.description,
        image: item.image
      });
      
      // Add to cart with the database product ID
      addItem({
        productId: dbProduct._id,
        product: dbProduct,
        quantity: 1,
        customizations: {},
        price: dbProduct.price,
      });
      
      router.push('/order');
    } catch (error) {
      console.error('Error adding to cart:', error);
      alert('Failed to add item to cart. Please try again.');
    }
  };
  const handleQuickAddToCart = (coffee: typeof COFFEE_TYPES[0]) => {
    // Find the actual product from the products list
    const product = products.find(p => p.name === coffee.name);
    
    if (product) {
      addItem({
        productId: product._id,
        product: product,
        quantity: 1,
        customizations: {},
        price: product.price,
      });
      openCart();
    }
  };

  // Function to handle quick add to cart from tea type cards
  const handleQuickAddToCartTea = (tea: typeof TEA_TYPES[0]) => {
    // Find the actual product from the products list
    const product = products.find(p => p.name === tea.name);
    
    if (product) {
      addItem({
        productId: product._id,
        product: product,
        quantity: 1,
        customizations: {},
        price: product.price,
      });
      openCart();
    } else {
      // If product not found in database, create a temporary product object
      const tempProduct = {
        _id: `temp-${tea.name}`,
        name: tea.name,
        description: tea.description,
        price: tea.price,
        image: tea.image,
        category: 'Tea',
        inStock: true,
      };
      addItem({
        productId: tempProduct._id,
        product: tempProduct,
        quantity: 1,
        customizations: {},
        price: tempProduct.price,
      });
      openCart();
    }
  };

  // Function to handle order now from coffee type cards
  const handleOrderNow = (coffee: typeof COFFEE_TYPES[0]) => {
    // Find the actual product from the products list
    const product = products.find(p => p.name === coffee.name);
    
    if (product) {
      addItem({
        productId: product._id,
        product: product,
        quantity: 1,
        customizations: {},
        price: product.price,
      });
    } else {
      // If product not found in database, create a temporary product object
      const tempProduct = {
        _id: `temp-${coffee.name}`,
        name: coffee.name,
        description: coffee.description,
        price: coffee.price,
        image: coffee.image,
        category: 'Coffee',
        inStock: true,
      };
      addItem({
        productId: tempProduct._id,
        product: tempProduct,
        quantity: 1,
        customizations: {},
        price: tempProduct.price,
      });
    }
    
    // Navigate to order page
    router.push('/order');
  };

  // Function to handle order now from tea type cards
  const handleOrderNowTea = (tea: typeof TEA_TYPES[0]) => {
    // Find the actual product from the products list
    const product = products.find(p => p.name === tea.name);
    
    if (product) {
      addItem({
        productId: product._id,
        product: product,
        quantity: 1,
        customizations: {},
        price: product.price,
      });
    } else {
      // If product not found in database, create a temporary product object
      const tempProduct = {
        _id: `temp-${tea.name}`,
        name: tea.name,
        description: tea.description,
        price: tea.price,
        image: tea.image,
        category: 'Tea',
        inStock: true,
      };
      addItem({
        productId: tempProduct._id,
        product: tempProduct,
        quantity: 1,
        customizations: {},
        price: tempProduct.price,
      });
    }
    
    // Navigate to order page
    router.push('/order');
  };

  // Function to get button class based on category
  const getCategoryButtonClass = (category: string) => {
    if (selectedCategory === category) {
      if (category === 'Coffee') {
        return 'bg-amber-800 text-white shadow-lg transform scale-105';
      }
      if (category === 'Tea') {
        return 'bg-green-700 text-white shadow-lg transform scale-105';
      }
      return 'bg-cafe-brown text-white';
    } else {
      if (category === 'Coffee') {
        return 'bg-amber-100 text-amber-900 hover:bg-amber-200 border-2 border-amber-300';
      }
      if (category === 'Tea') {
        return 'bg-green-100 text-green-900 hover:bg-green-200 border-2 border-green-300';
      }
      return 'bg-white text-cafe-brown hover:bg-cafe-cream';
    }
  };

  // Function to render category button content
  const renderCategoryButton = (category: string) => {
    if (category === 'Coffee') {
      return (
        <>
          <span className="mr-2 text-lg">☕</span>
          {category}
        </>
      );
    }
    if (category === 'Tea') {
      return (
        <>
          <span className="mr-2 text-lg">🍵</span>
          {category}
        </>
      );
    }
    return category;
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-cafe-cream">
        <Navbar />
        <Cart />
        <ProductModal
          productId={selectedProductId}
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedProductId(null);
          }}
        />

        <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-center mb-8 text-cafe-dark">Our Menu</h1>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-lg font-semibold transition-all duration-200 flex items-center ${getCategoryButtonClass(category)}`}
            >
              {renderCategoryButton(category)}
            </button>
          ))}
        </div>

        {/* Coffee Types Display - shown only when Coffee category is selected */}
        {selectedCategory === 'Coffee' && (
          <div className="mb-10 animate-fadeIn">
            <h2 className="text-2xl font-bold text-center mb-6 text-cafe-dark">Popular Coffee Types</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {COFFEE_TYPES.map((coffee, index) => (
                <div 
                  key={index} 
                  className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1"
                >
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={coffee.image} 
                      alt={coffee.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-lg text-cafe-dark">{coffee.name}</h3>
                      <span className="text-cafe-brown font-bold text-xl">₹{coffee.price.toFixed(2)}</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">{coffee.description}</p>
                    <div className="flex gap-2">
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          handleQuickAddToCart(coffee);
                        }}
                        className="flex-1 bg-cafe-brown text-white px-4 py-2 rounded-lg font-semibold hover:bg-cafe-dark transition flex items-center justify-center gap-2"
                      >
                        <ShoppingCart size={18} />
                        Add to Cart
                      </button>
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          console.log('Order Now clicked for:', coffee.name);
                          handleOrderNow(coffee);
                        }}
                        className="flex-1 bg-amber-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-amber-700 transition flex items-center justify-center gap-2"
                      >
                        <ShoppingBag size={18} />
                        Order Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tea Types Display - shown only when Tea category is selected */}
        {selectedCategory === 'Tea' && (
          <div className="mb-10 animate-fadeIn">
            <h2 className="text-2xl font-bold text-center mb-6 text-cafe-dark">Popular Tea Varieties</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {TEA_TYPES.map((tea, index) => (
                <div 
                  key={index} 
                  className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1"
                >
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={tea.image} 
                      alt={tea.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-lg text-cafe-dark">{tea.name}</h3>
                      <span className="text-cafe-brown font-bold text-xl">₹{tea.price.toFixed(2)}</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">{tea.description}</p>
                    <div className="flex gap-2">
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          handleUniversalAddToCart(tea, 'Tea');
                        }}
                        className="flex-1 bg-cafe-brown text-white px-4 py-2 rounded-lg font-semibold hover:bg-cafe-dark transition flex items-center justify-center gap-2"
                      >
                        <ShoppingCart size={18} />
                        Add to Cart
                      </button>
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          handleUniversalOrderNow(tea, 'Tea');
                        }}
                        className="flex-1 bg-amber-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-amber-700 transition flex items-center justify-center gap-2"
                      >
                        <ShoppingBag size={18} />
                        Order Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Cold Drinks Display */}
        {selectedCategory === 'Cold Drinks' && (
          <div className="mb-10 animate-fadeIn">
            <h2 className="text-2xl font-bold text-center mb-6 text-cafe-dark">Refreshing Cold Drinks</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {COLD_DRINKS_TYPES.map((drink, index) => (
                <div 
                  key={index} 
                  className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1"
                >
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={drink.image} 
                      alt={drink.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-lg text-cafe-dark">{drink.name}</h3>
                      <span className="text-cafe-brown font-bold text-xl">₹{drink.price.toFixed(2)}</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">{drink.description}</p>
                    <div className="flex gap-2">
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          handleUniversalAddToCart(drink, 'Cold Drinks');
                        }}
                        className="flex-1 bg-cafe-brown text-white px-4 py-2 rounded-lg font-semibold hover:bg-cafe-dark transition flex items-center justify-center gap-2"
                      >
                        <ShoppingCart size={18} />
                        Add to Cart
                      </button>
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          handleUniversalOrderNow(drink, 'Cold Drinks');
                        }}
                        className="flex-1 bg-amber-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-amber-700 transition flex items-center justify-center gap-2"
                      >
                        <ShoppingBag size={18} />
                        Order Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Pastries Display */}
        {selectedCategory === 'Pastries' && (
          <div className="mb-10 animate-fadeIn">
            <h2 className="text-2xl font-bold text-center mb-6 text-cafe-dark">Fresh Baked Pastries</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PASTRIES_TYPES.map((pastry, index) => (
                <div 
                  key={index} 
                  className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1"
                >
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={pastry.image} 
                      alt={pastry.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-lg text-cafe-dark">{pastry.name}</h3>
                      <span className="text-cafe-brown font-bold text-xl">₹{pastry.price.toFixed(2)}</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">{pastry.description}</p>
                    <div className="flex gap-2">
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          handleUniversalAddToCart(pastry, 'Pastries');
                        }}
                        className="flex-1 bg-cafe-brown text-white px-4 py-2 rounded-lg font-semibold hover:bg-cafe-dark transition flex items-center justify-center gap-2"
                      >
                        <ShoppingCart size={18} />
                        Add to Cart
                      </button>
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          handleUniversalOrderNow(pastry, 'Pastries');
                        }}
                        className="flex-1 bg-amber-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-amber-700 transition flex items-center justify-center gap-2"
                      >
                        <ShoppingBag size={18} />
                        Order Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Sandwiches Display */}
        {selectedCategory === 'Sandwiches' && (
          <div className="mb-10 animate-fadeIn">
            <h2 className="text-2xl font-bold text-center mb-6 text-cafe-dark">Delicious Sandwiches</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SANDWICHES_TYPES.map((sandwich, index) => (
                <div 
                  key={index} 
                  className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1"
                >
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={sandwich.image} 
                      alt={sandwich.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-lg text-cafe-dark">{sandwich.name}</h3>
                      <span className="text-cafe-brown font-bold text-xl">₹{sandwich.price.toFixed(2)}</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">{sandwich.description}</p>
                    <div className="flex gap-2">
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          handleUniversalAddToCart(sandwich, 'Sandwiches');
                        }}
                        className="flex-1 bg-cafe-brown text-white px-4 py-2 rounded-lg font-semibold hover:bg-cafe-dark transition flex items-center justify-center gap-2"
                      >
                        <ShoppingCart size={18} />
                        Add to Cart
                      </button>
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          handleUniversalOrderNow(sandwich, 'Sandwiches');
                        }}
                        className="flex-1 bg-amber-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-amber-700 transition flex items-center justify-center gap-2"
                      >
                        <ShoppingBag size={18} />
                        Order Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Other Items Display */}
        {selectedCategory === 'Other' && (
          <div className="mb-10 animate-fadeIn">
            <h2 className="text-2xl font-bold text-center mb-6 text-cafe-dark">Other Delights</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {OTHER_TYPES.map((item, index) => (
                <div 
                  key={index} 
                  className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1"
                >
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-lg text-cafe-dark">{item.name}</h3>
                      <span className="text-cafe-brown font-bold text-xl">₹{item.price.toFixed(2)}</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">{item.description}</p>
                    <div className="flex gap-2">
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          handleUniversalAddToCart(item, 'Other');
                        }}
                        className="flex-1 bg-cafe-brown text-white px-4 py-2 rounded-lg font-semibold hover:bg-cafe-dark transition flex items-center justify-center gap-2"
                      >
                        <ShoppingCart size={18} />
                        Add to Cart
                      </button>
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          handleUniversalOrderNow(item, 'Other');
                        }}
                        className="flex-1 bg-amber-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-amber-700 transition flex items-center justify-center gap-2"
                      >
                        <ShoppingBag size={18} />
                        Order Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Products Grid */}
        <div id="coffee-products">
          {filteredProducts.length > 0 ? (
            <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <div
                  key={product._id}
                  onClick={() => handleProductClick(product._id)}
                  className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition cursor-pointer"
                >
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
                    <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                    <p className="text-gray-600 text-sm mb-2 line-clamp-2">
                      {product.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <p className="text-cafe-brown font-bold text-lg">
                        ₹{product.price.toFixed(2)}
                      </p>
                      {!product.inStock && (
                        <span className="text-red-500 text-sm">Out of Stock</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center text-gray-500 py-12">
              No products found in this category
            </div>
          )}
        </div>
      </div>
    </div>
    </ProtectedRoute>
  );
}