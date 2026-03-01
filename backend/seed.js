import mongoose from 'mongoose';
import Product from './models/Product.js';

const products = [
  // Coffee
  {
    name: 'Espresso',
    description: 'Strong and concentrated coffee',
    price: 102.50,
    image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400',
    category: 'Coffee',
    inStock: true,
    featured: true
  },
  {
    name: 'Cappuccino',
    description: 'Espresso with steamed milk foam',
    price: 154.00,
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400',
    category: 'Coffee',
    inStock: true,
    featured: true
  },
  {
    name: 'Latte',
    description: 'Espresso with lots of steamed milk',
    price: 204.50,
    image: 'https://images.unsplash.com/photo-1561047029-3000c68339ca?w=400',
    category: 'Coffee',
    inStock: true,
    featured: false
  },
  {
    name: 'Mocha',
    description: 'Coffee with chocolate and steamed milk',
    price: 94.75,
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
    category: 'Coffee',
    inStock: true,
    featured: true
  },
  {
    name: 'Americano',
    description: 'Espresso diluted with hot water',
    price: 53.00,
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400',
    category: 'Coffee',
    inStock: true,
    featured: false
  },
  {
    name: 'Macchiato',
    description: 'Espresso with a small amount of milk',
    price: 103.75,
    image: 'https://images.unsplash.com/photo-1459755486867-b55449bb39ff?w=400',
    category: 'Coffee',
    inStock: true,
    featured: false
  },

  // Tea
  {
    name: 'Green Tea',
    description: 'Refreshing and healthy green tea',
    price: 153.00,
    image: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400&auto=format&fit=crop',
    category: 'Tea',
    inStock: true,
    featured: false
  },
  {
    name: 'Chai Tea',
    description: 'Spiced chai tea latte',
    price: 204.50,
    image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400&auto=format&fit=crop',
    category: 'Tea',
    inStock: true,
    featured: true
  },
  {
    name: 'Black Tea',
    description: 'Classic bold black tea',
    price: 92.50,
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=400&auto=format&fit=crop',
    category: 'Tea',
    inStock: true,
    featured: false
  },
  {
    name: 'Earl Grey',
    description: 'Aromatic bergamot-infused tea',
    price: 53.50,
    image: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=400&auto=format&fit=crop',
    category: 'Tea',
    inStock: true,
    featured: false
  },
  {
    name: 'Herbal Tea',
    description: 'Caffeine-free herbal infusion',
    price: 103.25,
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&auto=format&fit=crop',
    category: 'Tea',
    inStock: true,
    featured: false
  },
  {
    name: 'Oolong Tea',
    description: 'Traditional Chinese oolong',
    price: 154.00,
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&auto=format&fit=crop',
    category: 'Tea',
    inStock: true,
    featured: false
  },

  // Cold Drinks
  {
    name: 'Iced Coffee',
    description: 'Chilled coffee over ice',
    price: 203.50,
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=400&auto=format&fit=crop',
    category: 'Cold Drinks',
    inStock: true,
    featured: false
  },
  {
    name: 'Cold Brew',
    description: 'Smooth cold-brewed coffee',
    price: 94.00,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&auto=format&fit=crop',
    category: 'Cold Drinks',
    inStock: true,
    featured: true
  },
  {
    name: 'Smoothie',
    description: 'Fresh fruit smoothie',
    price: 55.00,
    image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=400&auto=format&fit=crop',
    category: 'Cold Drinks',
    inStock: true,
    featured: true
  },
  {
    name: 'Lemonade',
    description: 'Fresh squeezed lemonade',
    price: 103.75,
    image: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400&auto=format&fit=crop',
    category: 'Cold Drinks',
    inStock: true,
    featured: false
  },
  {
    name: 'Milkshake',
    description: 'Creamy vanilla milkshake',
    price: 154.50,
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&auto=format&fit=crop',
    category: 'Cold Drinks',
    inStock: true,
    featured: false
  },
  {
    name: 'Fresh Juice',
    description: 'Freshly squeezed orange juice',
    price: 204.25,
    image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&auto=format&fit=crop',
    category: 'Cold Drinks',
    inStock: true,
    featured: false
  },

  // Pastries
  {
    name: 'Croissant',
    description: 'Buttery, flaky croissant',
    price: 93.00,
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&auto=format&fit=crop',
    category: 'Pastries',
    inStock: true,
    featured: false
  },
  {
    name: 'Blueberry Muffin',
    description: 'Fresh baked blueberry muffin',
    price: 53.50,
    image: 'https://images.unsplash.com/photo-1587668178277-295251f900ce?w=400&auto=format&fit=crop',
    category: 'Pastries',
    inStock: true,
    featured: true
  },
  {
    name: 'Chocolate Chip Cookie',
    description: 'Chewy chocolate chip cookie',
    price: 102.50,
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&auto=format&fit=crop',
    category: 'Pastries',
    inStock: true,
    featured: false
  },
  {
    name: 'Cinnamon Roll',
    description: 'Sweet cinnamon roll with icing',
    price: 154.00,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&auto=format&fit=crop',
    category: 'Pastries',
    inStock: true,
    featured: false
  },
  {
    name: 'Brownie',
    description: 'Rich chocolate brownie',
    price: 203.25,
    image: 'https://images.unsplash.com/photo-1607920591413-4ec007e70023?w=400&auto=format&fit=crop',
    category: 'Pastries',
    inStock: true,
    featured: false
  },
  {
    name: 'Danish Pastry',
    description: 'Flaky fruit-filled danish',
    price: 93.75,
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&auto=format&fit=crop',
    category: 'Pastries',
    inStock: true,
    featured: false
  },

  // Sandwiches
  {
    name: 'BLT Sandwich',
    description: 'Bacon, lettuce, and tomato',
    price: 58.00,
    image: 'https://images.unsplash.com/photo-1481070414801-51b21d9e8305?w=400&auto=format&fit=crop',
    category: 'Sandwiches',
    inStock: true,
    featured: true
  },
  {
    name: 'Turkey Club',
    description: 'Triple-decker turkey sandwich',
    price: 109.50,
    image: 'https://images.unsplash.com/photo-1619894527920-965f131a2c6e?w=400&auto=format&fit=crop',
    category: 'Sandwiches',
    inStock: true,
    featured: false
  },
  {
    name: 'Grilled Cheese',
    description: 'Melted cheese on toasted bread',
    price: 156.50,
    image: 'https://images.unsplash.com/photo-1528736235302-52922df5c122?w=400&auto=format&fit=crop',
    category: 'Sandwiches',
    inStock: true,
    featured: false
  },
  {
    name: 'Chicken Salad Sandwich',
    description: 'Chicken salad on fresh bread',
    price: 208.50,
    image: 'https://images.unsplash.com/photo-1550507992-eb63ffee0847?w=400&auto=format&fit=crop',
    category: 'Sandwiches',
    inStock: true,
    featured: true
  },
  {
    name: 'Veggie Sandwich',
    description: 'Fresh vegetables and hummus',
    price: 97.50,
    image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400&auto=format&fit=crop',
    category: 'Sandwiches',
    inStock: true,
    featured: false
  },
  {
    name: 'Ham & Cheese',
    description: 'Classic ham and cheese',
    price: 57.00,
    image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=400&auto=format&fit=crop',
    category: 'Sandwiches',
    inStock: true,
    featured: false
  },

  // Other
  {
    name: 'Salad Bowl',
    description: 'Fresh mixed greens salad',
    price: 107.00,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&auto=format&fit=crop',
    category: 'Other',
    inStock: true,
    featured: false
  },
  {
    name: 'Soup of the Day',
    description: 'Homemade daily soup',
    price: 155.50,
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&auto=format&fit=crop',
    category: 'Other',
    inStock: true,
    featured: false
  },
  {
    name: 'Bagel',
    description: 'Fresh bagel with cream cheese',
    price: 203.50,
    image: 'https://images.unsplash.com/photo-1551106652-a5bcf4b29a50?w=400&auto=format&fit=crop',
    category: 'Other',
    inStock: true,
    featured: false
  },
  {
    name: 'Fruit Cup',
    description: 'Seasonal fresh fruit',
    price: 94.50,
    image: 'https://images.unsplash.com/photo-1564093497595-593b96d80180?w=400&auto=format&fit=crop',
    category: 'Other',
    inStock: true,
    featured: false
  },
  {
    name: 'Yogurt Parfait',
    description: 'Yogurt with granola and berries',
    price: 55.00,
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&auto=format&fit=crop',
    category: 'Other',
    inStock: true,
    featured: false
  },
  {
    name: 'Wrap',
    description: 'Chicken caesar wrap',
    price: 108.00,
    image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&auto=format&fit=crop',
    category: 'Other',
    inStock: true,
    featured: false
  }
];

const seedProducts = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/cafe-management');

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Insert new products
    await Product.insertMany(products);
    console.log(`Seeded ${products.length} products successfully`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding products:', error);
    process.exit(1);
  }
};

seedProducts();
