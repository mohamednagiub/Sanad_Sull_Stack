const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });
const User = require('../models/User');
const Doctor = require('../models/Doctor');

async function testSync() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to DB');
    
    const user = await User.findOne({ role: 'doctor' });
    if (!user) {
      console.log('No doctor user found to test with');
      process.exit();
    }
    
    console.log('Testing sync for user:', user.email);
    const doc = await Doctor.findOneAndUpdate(
      { userId: user._id },
      { 
        name: user.name, 
        specialty: user.specialty || 'alzheimer', 
        province: user.governorate || 'cairo', 
        image: user.profileImage || '/img/team-1.jpg'
      },
      { upsert: true, new: true }
    );
    console.log('Sync Success:', doc);
    process.exit();
  } catch (err) {
    console.error('Sync FAILED:', err.message);
    process.exit(1);
  }
}

testSync();
