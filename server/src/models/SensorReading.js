const mongoose = require('mongoose');

const sensorReadingSchema = new mongoose.Schema({
  user: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  hr: { 
    type: Number, 
    required: true 
  },
  spo2: { 
    type: Number, 
    required: true 
  },
  timestamp: { 
    type: Date, 
    default: Date.now 
  }
}, { timestamps: true });

module.exports = mongoose.model('SensorReading', sensorReadingSchema);
