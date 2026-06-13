const Booking = require('../models/Booking');
const User = require('../models/User');

// @desc    Create new booking
// @route   POST /api/bookings
const createBooking = async (req, res) => {
  try {
    const { doctorId, doctorName, doctorSpecialty, doctorImage, patientId, patientName, patientPhone, time, date, sessionType } = req.body;
    const booking = await Booking.create({
      doctorId, 
      doctorName, 
      doctorSpecialty, 
      doctorImage, 
      patientId, 
      patientName, 
      patientPhone,
      time, 
      date,
      sessionType
    });
    if (booking) {
      res.status(201).json(booking);
    } else {
      res.status(400).json({ message: 'Invalid booking data' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get bookings for user
// @route   GET /api/bookings
const getBookings = async (req, res) => {
  try {
    const { userId, role } = req.query;
    const query = {};
    if (role === 'doctor') query.doctorId = userId;
    if (role === 'patient') query.patientId = userId;

    const bookings = await Booking.find(query).sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get unique patients for a doctor
// @route   GET /api/bookings/patients
const getDoctorPatients = async (req, res) => {
  try {
    const doctorId = req.user._id;
    // Get unique patient IDs from confirmed or any bookings
    const patientIds = await Booking.distinct('patientId', { doctorId });
    
    // Fetch full user profiles for these patients (enriched with medical info)
    const patients = await User.find({ _id: { $in: patientIds } }).select('-password');
    
    res.json(patients);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update booking status
// @route   PATCH /api/bookings/:id
const updateBookingStatus = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (booking) {
      booking.status = req.body.status || booking.status;
      const updatedBooking = await booking.save();
      res.json(updatedBooking);
    } else {
      res.status(404).json({ message: 'Booking not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { createBooking, getBookings, getDoctorPatients, updateBookingStatus };
