const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });
const mongoose = require('mongoose');
const User = require('../models/User');
const Doctor = require('../models/Doctor');
const Product = require('../models/Product');
const connectDB = require('../config/db');

const initialUsers = [
  {
    name: "Admin Sanad",
    email: "admin@sanad.com",
    password: "123",
    role: "admin",
    phone: "01011111111",
    governorate: "Cairo",
    city: "Maadi",
    address: "Administration Building, Floor 1",
    profileImage: "https://ui-avatars.com/api/?name=Admin+Sanad&background=0D8ABC&color=fff"
  },
  {
    name: "Dr. Aya Mohamed",
    email: "dr.aya@sanad.com",
    password: "123",
    role: "doctor",
    phone: "01022222222",
    governorate: "Cairo",
    city: "Nasr City",
    address: "Abbas El Akkad St, Building 14",
    specialty: "psy",
    nationalId: "29001011234567",
    profileImage: "/img/2e18da0283332bc05a0764dea012894a.jpg",
    idCardImage: "id_sample.pdf"
  },
  {
    name: "Dr. Naermen Salah",
    email: "dr.nermine@sanad.com",
    password: "123",
    role: "doctor",
    phone: "01033333333",
    governorate: "Giza",
    city: "October",
    address: "Zayed Entrance 2",
    specialty: "psy",
    nationalId: "29505051234568",
    profileImage: "/img/team-2.jpg"
  },
  {
    name: "Ahmed Patient",
    email: "ahmed@sanad.com",
    password: "123",
    role: "patient",
    phone: "01044444444",
    governorate: "Giza",
    city: "Dokki",
    address: "Tahrir St, Apt 12",
    condition: "Social Anxiety",
    conditionDetails: "Patient experiences anxiety in large social gatherings since childhood.",
    profileImage: "https://ui-avatars.com/api/?name=Ahmed+Patient&background=random"
  }
];

const initialProducts = [
  { name: "Sensory Balance Board", price: "45.00", cat: "games", image: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80' },
  { name: "Cognitive Flash Cards", price: "12.00", cat: "edu", image: 'https://images.unsplash.com/photo-1584441484419-651637550f7e?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80' },
  { name: "Adaptive Grip Utensils", price: "25.00", cat: "devices", image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80' }
];

const seedData = async () => {
  try {
    console.log('Connecting to MongoDB Atlas...');
    await connectDB();

    console.log('Purging database...');
    await User.deleteMany();
    await Doctor.deleteMany();
    await Product.deleteMany();

    console.log('Seeding fully detailed user accounts...');
    for (const u of initialUsers) {
      const user = await User.create(u);
      
      if (user.role === 'doctor') {
        await Doctor.create({
          userId: user._id,
          name: user.name,
          role: 'Psychiatrist',
          specialty: user.specialty,
          province: user.governorate,
          image: user.profileImage,
          available: true
        });
      }
    }

    console.log('Seeding products...');
    await Product.insertMany(initialProducts);

    console.log('--- DATABASE RE-SEEDED SUCCESSFULLY ---');
    console.log('Admin account ready: admin@sanad.com / 123');
    console.log('Doctor account ready: dr.aya@sanad.com / 123');
    console.log('Patient account ready: ahmed@sanad.com / 123');
    
    process.exit();
  } catch (error) {
    console.error('CRITICAL SEEDING ERROR:', error.message);
    process.exit(1);
  }
};

seedData();
