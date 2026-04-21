const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  role: { type: String, default: 'Specialist' },
  specialty: { type: String, default: 'alzheimer' },
  province: { type: String, default: 'cairo' },
  image: { type: String, default: '/img/team-1.jpg' },
  available: { type: Boolean, default: true },
  consultationPrice: { type: Number, default: 0 },
  schedule: [
    {
      day: String,
      enabled: { type: Boolean, default: true },
      start: { type: String, default: '09:00' },
      end: { type: String, default: '17:00' }
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model('Doctor', doctorSchema);
