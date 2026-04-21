const mongoose = require('mongoose');
const Booking = require('./src/models/Booking');
const Doctor = require('./src/models/Doctor');
require('dotenv').config();

const fixBookings = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB...');

    const bookings = await Booking.find({});
    for (let booking of bookings) {
      // Check if current doctorId is actually a Doctor document ID and not a User ID
      try {
        const doctorDoc = await Doctor.findById(booking.doctorId);
        if (doctorDoc) {
          console.log(`Fixing booking for ${booking.doctorName}: ${booking.doctorId} -> ${doctorDoc.userId}`);
          booking.doctorId = doctorDoc.userId;
          await booking.save();
        }
      } catch (e) {
        // Skip if id is not valid or other errors
      }
    }

    console.log('All legacy bookings fixed successfully.');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

fixBookings();
