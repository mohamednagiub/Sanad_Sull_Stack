const express = require('express');
const router = express.Router();
const { createBooking, getBookings, getDoctorPatients, updateBookingStatus } = require('../controllers/bookingController');
const { protect } = require('../middleware/auth');

router.route('/')
  .post(protect, createBooking)
  .get(protect, getBookings);

router.get('/patients', protect, getDoctorPatients);

router.patch('/:id', protect, updateBookingStatus);

module.exports = router;
