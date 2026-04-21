const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['patient', 'doctor', 'admin'], default: 'patient' },
  status: { type: String, enum: ['active', 'inactive'], default: 'active' },
  
  // Profile Completion Fields
  phone: { type: String },
  governorate: { type: String },
  city: { type: String },
  address: { type: String },
  profileImage: { type: String },
  idCardImage: { type: String },
  bio: { type: String },
  
  // Health Profile (Mostly for patients)
  condition: { type: String },
  conditionDetails: { type: String },
  bloodGroup: { type: String },
  height: { type: String },
  weight: { type: String },
  allergies: { type: String },
  medications: { type: String },
  emergencyContact: { type: String },
  
  // Role Specific (For doctors)
  specialty: { type: String },
  nationalId: { type: String },
  consultationPrice: { type: Number, default: 0 },
  isFeatured: { type: Boolean, default: false }, // Pin to homepage
  schedule: [
    {
      day: String,
      enabled: { type: Boolean, default: true },
      start: { type: String, default: '09:00' },
      end: { type: String, default: '17:00' }
    }
  ]
}, { timestamps: true });

userSchema.pre('save', async function() {
  if (!this.isModified('password')) {
    return;
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
