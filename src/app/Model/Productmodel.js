import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, default: '' },
    sku: { type: String, default: '' },

    categoryId: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: 'Categories', 
      required: true 
    },

    image: { 
      type: String, 
      default: '' 
    }, // <--- Image field correctly added

    quantities: [
      {
        label: { type: String, required: true }, // e.g., "Small", "Medium", "Large"
        unit: { type: String, required: true }, // e.g., "500g", "1kg"
        price: { type: String, default: '' },
        mrp: { type: Number, required: true },
      },
    ],
  },

  { timestamps: true } // auto add createdAt and updatedAt
);

const Product =
  mongoose.models.Product || mongoose.model('Product', productSchema);

export default Product;

