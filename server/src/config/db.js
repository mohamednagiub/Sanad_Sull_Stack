const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`⚠️  MongoDB Connection Failed: ${error.message}`);
    console.warn('🚀 Server will continue running — DB-dependent routes will return errors until MongoDB is available.');
    // Do NOT exit — allow non-DB routes (like /api/chat) to work
  }
};

module.exports = connectDB;
