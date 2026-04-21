const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, required: true },
  stock: { type: Number, required: true, default: 0 },
  discount: { type: Number, default: 0 }, // percentage 0-100
  image: { type: String }, // URL or base64
  description: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
