const express = require('express');
const router = express.Router();
const { createReading, getReadings, getLiveData, discoverSensor } = require('../controllers/sensorController');
const { protect } = require('../middleware/auth');

router.route('/readings')
  .post(protect, createReading)
  .get(protect, getReadings);

// Proxy route: GET /api/sensor/live?ip=192.168.1.XX
router.get('/live', protect, getLiveData);

// Auto-discover ESP32 on LAN
router.get('/discover', protect, discoverSensor);

module.exports = router;
