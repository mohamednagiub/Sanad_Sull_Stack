const mongoose = require('mongoose');
const Booking = require('./src/models/Booking');
const User = require('./src/models/User');
require('dotenv').config();

const importPhoneNumbers = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB...');

    const bookings = await Booking.find({});
    let updated = 0;
    
    for (let booking of bookings) {
      if (!booking.patientPhone) {
        const patient = await User.findById(booking.patientId);
        if (patient) {
          booking.patientPhone = patient.phone || '01012345678'; // fallback
          await booking.save();
          updated++;
          console.log(`Updated phone for booking ${booking._id}: ${booking.patientPhone}`);
        }
      }
    }

    console.log(`Successfully updated ${updated} legacy bookings with phone numbers.`);
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

importPhoneNumbers();
