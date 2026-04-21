const mongoose = require('mongoose');
const User = require('./server/src/models/User');
const Doctor = require('./server/src/models/Doctor');
require('dotenv').config({ path: './server/.env' });

const updateDoctors = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB...');

    const defaultSchedule = [
      { day: 'Sunday', enabled: true, start: '09:00', end: '17:00' },
      { day: 'Monday', enabled: true, start: '09:00', end: '17:00' },
      { day: 'Tuesday', enabled: true, start: '09:00', end: '17:00' },
      { day: 'Wednesday', enabled: true, start: '09:00', end: '17:00' },
      { day: 'Thursday', enabled: true, start: '09:00', end: '17:00' },
      { day: 'Friday', enabled: false, start: '00:00', end: '00:00' },
      { day: 'Saturday', enabled: false, start: '00:00', end: '00:00' },
    ];

    const doctors = await Doctor.find({});
    for (let doc of doctors) {
      doc.schedule = defaultSchedule;
      doc.consultationPrice = 450;
      await doc.save();
      console.log(`Updated schedule for: ${doc.name}`);
    }

    console.log('All doctors updated successfully.');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

updateDoctors();
