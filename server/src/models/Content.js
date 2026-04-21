const mongoose = require('mongoose');

const contentSchema = new mongoose.Schema({
  title: { type: String, required: true },
  type: { type: String, enum: ['article', 'video', 'tip', 'course'], required: true },
  description: { type: String }, 
  url: { type: String }, 
  image: { type: String }, 
  author: { type: String, required: true },
  category: { type: String }, // For video categories or tip tags
  duration: { type: String }, // For videos and courses (e.g., '12:45' or '4 Hours')
  modules: { type: String }, // For courses (e.g., '5 Modules')
  instructor: { type: String }, // Specifically for courses
  views: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Content', contentSchema);
