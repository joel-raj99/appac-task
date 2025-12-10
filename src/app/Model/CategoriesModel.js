import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

// Correct export
const Categories = mongoose.models.Categories || mongoose.model('Categories', categorySchema);

export default Categories;
