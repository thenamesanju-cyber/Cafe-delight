import mongoose from 'mongoose';

const customizationOptionSchema = new mongoose.Schema({
  name: { type: String, required: true },
  options: [{ type: String, required: true }],
  required: { type: Boolean, default: false }
});

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String, default: '' },
  category: { 
    type: String, 
    required: true,
    enum: ['Coffee', 'Tea', 'Cold Drinks', 'Pastries', 'Sandwiches', 'Other']
  },
  customizationOptions: [customizationOptionSchema],
  inStock: { type: Boolean, default: true },
  featured: { type: Boolean, default: false }
}, {
  timestamps: true
});

export default mongoose.model('Product', productSchema);

