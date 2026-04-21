const User = require('../models/User');
const Booking = require('../models/Booking');

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}).select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateUserStatus = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    
    user.status = req.body.status || (user.status === 'active' ? 'inactive' : 'active');
    await user.save();
    
    // Return updated user without password
    const updatedUser = await User.findById(user._id).select('-password');
    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    
    await user.deleteOne();
    res.json({ id: req.params.id, message: 'User removed completely' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({}).sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateBookingAdmin = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    
    booking.status = req.body.status || booking.status;
    await booking.save();
    
    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const Content = require('../models/Content');

const getAllContent = async (req, res) => {
  try {
    const contents = await Content.find({}).sort({ createdAt: -1 });
    res.json(contents);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createContent = async (req, res) => {
  try {
    const content = new Content({
      ...req.body,
      author: req.user.name || 'Admin',
    });
    const createdContent = await content.save();
    res.status(201).json(createdContent);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteContent = async (req, res) => {
  try {
    const content = await Content.findById(req.params.id);
    if (!content) return res.status(404).json({ message: 'Content not found' });
    
    await content.deleteOne();
    res.json({ id: req.params.id, message: 'Content removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const toggleDoctorFeature = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user || user.role !== 'doctor') return res.status(404).json({ message: 'Doctor not found' });
    
    // Check if we already have 4 featured doctors (if trying to feature a new one)
    if (!user.isFeatured) {
       const featureCount = await User.countDocuments({ role: 'doctor', isFeatured: true });
       if (featureCount >= 4) {
          return res.status(400).json({ message: 'Maximum 4 featured doctors allowed.' });
       }
    }
    
    user.isFeatured = !user.isFeatured;
    await user.save();
    
    const updatedUser = await User.findById(user._id).select('-password');
    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const Product = require('../models/Product');

const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find({}).sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createProduct = async (req, res) => {
  try {
    const product = new Product(req.body);
    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    await product.deleteOne();
    res.json({ id: req.params.id, message: 'Product removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    Object.assign(product, req.body);
    const updated = await product.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAllUsers, updateUserStatus, deleteUser, getAllBookings, updateBookingAdmin, getAllContent, createContent, deleteContent, toggleDoctorFeature, getAllProducts, createProduct, deleteProduct, updateProduct };
