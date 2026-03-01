import { ShoppingCart, ShoppingBag } from 'lucide-react';

interface CategoryItem {
  name: string;
  image: string;
  description: string;
  price: number;
}

interface CategorySectionProps {
  title: string;
  items: CategoryItem[];
  onAddToCart: (item: CategoryItem) => void;
  onOrderNow: (item: CategoryItem) => void;
}

export default function CategorySection({ title, items, onAddToCart, onOrderNow }: CategorySectionProps) {
  return (
    <div className="mb-10 animate-fadeIn">
      <h2 className="text-2xl font-bold text-center mb-6 text-cafe-dark">{title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item, index) => (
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
                    onAddToCart(item);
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
                    onOrderNow(item);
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
  );
}
