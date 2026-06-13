const Doctor = require('../models/Doctor');

// @desc    Get all doctors
// @route   GET /api/doctors
const getDoctors = async (req, res) => {
  try {
    const { specialty, province } = req.query;
    const query = {};
    if (specialty) query.specialty = specialty;
    if (province) query.province = province;

    const doctors = await Doctor.find(query);
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single doctor
// @route   GET /api/doctors/:id
const getDoctorById = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (doctor) {
      res.json(doctor);
    } else {
      res.status(404).json({ message: 'Doctor not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getDoctors, getDoctorById };
