const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Doctor = require('../models/Doctor');

const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// @desc    Register user
const registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({ name, email, password, role });

    if (user) {
      if (role === 'doctor') {
        try {
          await Doctor.create({
            userId: user._id,
            name: user.name,
          });
        } catch (doctorErr) {
          console.error('Doctor record creation failed:', doctorErr.message);
        }
      }

      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
        token: generateToken(user._id, user.role)
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Login user
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      if (user.status === 'inactive') {
        return res.status(403).json({ message: 'Your account has been suspended by an administrator.' });
      }
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        governorate: user.governorate,
        city: user.city,
        address: user.address,
        profileImage: user.profileImage,
        idCardImage: user.idCardImage,
        condition: user.condition,
        conditionDetails: user.conditionDetails,
        specialty: user.specialty,
        bio: user.bio,
        bloodGroup: user.bloodGroup,
        height: user.height,
        weight: user.weight,
        allergies: user.allergies,
        medications: user.medications,
        emergencyContact: user.emergencyContact,
        schedule: user.schedule,
        consultationPrice: user.consultationPrice,
        createdAt: user.createdAt,
        token: generateToken(user._id, user.role)
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user profile (Current logged in user)
const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    if (user) {
      res.json(user);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update User Profile
const updateUserProfile = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    const user = await User.findById(req.user._id);

    if (user) {
      user.name = req.body.name !== undefined ? req.body.name : user.name;
      user.phone = req.body.phone !== undefined ? req.body.phone : user.phone;
      user.governorate = req.body.governorate !== undefined ? req.body.governorate : user.governorate;
      user.city = req.body.city !== undefined ? req.body.city : user.city;
      user.address = req.body.address !== undefined ? req.body.address : user.address;
      user.profileImage = req.body.profileImage !== undefined ? req.body.profileImage : user.profileImage;
      user.idCardImage = req.body.idCardImage !== undefined ? req.body.idCardImage : user.idCardImage;
      user.bio = req.body.bio !== undefined ? req.body.bio : user.bio;
      
      // Health fields
      user.bloodGroup = req.body.bloodGroup !== undefined ? req.body.bloodGroup : user.bloodGroup;
      user.height = req.body.height !== undefined ? req.body.height : user.height;
      user.weight = req.body.weight !== undefined ? req.body.weight : user.weight;
      user.allergies = req.body.allergies !== undefined ? req.body.allergies : user.allergies;
      user.medications = req.body.medications !== undefined ? req.body.medications : user.medications;
      user.emergencyContact = req.body.emergencyContact !== undefined ? req.body.emergencyContact : user.emergencyContact;

      // Schedule field
      if (req.body.schedule) {
        user.schedule = req.body.schedule;
      }

      // Role Specific
      if (req.body.consultationPrice !== undefined) {
        user.consultationPrice = req.body.consultationPrice;
      }

      if (user.role === 'patient') {
        user.condition = req.body.condition !== undefined ? req.body.condition : user.condition;
        user.conditionDetails = req.body.conditionDetails !== undefined ? req.body.conditionDetails : user.conditionDetails;
      } else if (user.role === 'doctor') {
        user.specialty = req.body.specialty !== undefined ? req.body.specialty : user.specialty;
        user.nationalId = req.body.nationalId !== undefined ? req.body.nationalId : user.nationalId;
        
        // Sync with Doctor discovery collection
        try {
          await Doctor.findOneAndUpdate(
            { userId: user._id },
            { 
              name: user.name, 
              specialty: user.specialty, 
              province: user.governorate, 
              image: user.profileImage,
              consultationPrice: user.consultationPrice,
              schedule: user.schedule
            },
            { upsert: true }
          );
        } catch (doctorSyncErr) {
          console.error('Doctor Sync Error:', doctorSyncErr.message);
        }
      }

      const updatedUser = await user.save();

      res.json({
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
        phone: updatedUser.phone,
        governorate: updatedUser.governorate,
        city: updatedUser.city,
        address: updatedUser.address,
        profileImage: updatedUser.profileImage,
        idCardImage: updatedUser.idCardImage,
        condition: updatedUser.condition,
        conditionDetails: updatedUser.conditionDetails,
        specialty: updatedUser.specialty,
        bio: updatedUser.bio,
        bloodGroup: updatedUser.bloodGroup,
        height: updatedUser.height,
        weight: updatedUser.weight,
        allergies: updatedUser.allergies,
        medications: updatedUser.medications,
        emergencyContact: updatedUser.emergencyContact,
        schedule: updatedUser.schedule,
        consultationPrice: updatedUser.consultationPrice,
        createdAt: updatedUser.createdAt,
        token: generateToken(updatedUser._id, updatedUser.role)
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { registerUser, loginUser, getMe, updateUserProfile };
