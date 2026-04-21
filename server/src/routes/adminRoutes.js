const express = require('express');
const router = express.Router();
const { getAllUsers, updateUserStatus, deleteUser, getAllBookings, updateBookingAdmin, getAllContent, createContent, deleteContent, toggleDoctorFeature, getAllProducts, createProduct, deleteProduct, updateProduct } = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

// All admin routes are protected and require admin role
router.use(protect);
router.use(authorize('admin'));

router.route('/users')
  .get(getAllUsers);

router.route('/users/:id/status')
  .patch(updateUserStatus);

router.route('/users/:id')
  .delete(deleteUser);

router.route('/bookings')
  .get(getAllBookings);

router.route('/bookings/:id/status')
  .patch(updateBookingAdmin);

router.route('/content')
  .get(getAllContent)
  .post(createContent);

router.route('/content/:id')
  .delete(deleteContent);

router.route('/doctors/:id/feature')
  .patch(toggleDoctorFeature);

router.route('/products')
  .get(getAllProducts)
  .post(createProduct);

router.route('/products/:id')
  .delete(deleteProduct)
  .patch(updateProduct);

module.exports = router;
