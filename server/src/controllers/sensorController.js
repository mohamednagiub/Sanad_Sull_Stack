const SensorReading = require('../models/SensorReading');
const axios = require('axios');
const os = require('os');

// Helper to get local subnet (e.g., '192.168.1') dynamically from network interfaces
const getLocalSubnet = () => {
  try {
    const interfaces = os.networkInterfaces();
    for (const name of Object.keys(interfaces)) {
      for (const net of interfaces[name]) {
        // Skip loopback and non-IPv4 addresses
        if (net.family === 'IPv4' && !net.internal) {
          const parts = net.address.split('.');
          // We target subnets starting with 192.168.x.x (typical LANs)
          if (parts.length === 4 && parts[0] === '192') {
            console.log(`[SensorController] Detected active local subnet: ${parts[0]}.${parts[1]}.${parts[2]}.x`);
            return `${parts[0]}.${parts[1]}.${parts[2]}`;
          }
        }
      }
    }
  } catch (err) {
    console.error('[SensorController] Error detecting local subnet:', err);
  }
  console.log('[SensorController] Subnet detection failed, falling back to 192.168.1');
  return '192.168.1'; // fallback
};

// Helper to chunk an array
const chunkArray = (arr, size) => {
  const chunks = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
};

// @desc    Create a new sensor reading
// @route   POST /api/sensor/readings
// @access  Private
const createReading = async (req, res) => {
  try {
    const { hr, spo2 } = req.body;

    if (hr === undefined || spo2 === undefined) {
      return res.status(400).json({ message: 'Heart rate and SpO2 are required' });
    }

    const reading = await SensorReading.create({
      user: req.user._id,
      hr: parseFloat(hr),
      spo2: parseFloat(spo2)
    });

    res.status(201).json(reading);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get sensor readings for current user
// @route   GET /api/sensor/readings
// @access  Private
const getReadings = async (req, res) => {
  try {
    const readings = await SensorReading.find({ user: req.user._id })
      .sort({ timestamp: -1 })
      .limit(50); // Limit to last 50 readings to keep it fast

    res.json(readings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Proxy live data from ESP32 sensor
// @route   GET /api/sensor/live?ip=192.168.1.XX
// @access  Private
const getLiveData = async (req, res) => {
  const { ip } = req.query;
  if (!ip) {
    return res.status(400).json({ message: 'ESP32 IP address is required as ?ip= query param' });
  }
  try {
    const response = await axios.get(`http://${ip}/data`, { timeout: 5000 });
    res.json(response.data);
  } catch (error) {
    res.status(502).json({ message: 'Cannot reach ESP32 sensor', detail: error.message });
  }
};

// @desc    Auto-discover ESP32 on local subnet dynamically in chunks
// @route   GET /api/sensor/discover
// @access  Private
const discoverSensor = async (req, res) => {
  const subnet = getLocalSubnet();
  console.log(`[SensorController] Starting ESP32 auto-discovery scan on ${subnet}.0/24 subnet...`);
  
  const ips = [];
  for (let i = 1; i <= 254; i++) {
    ips.push(`${subnet}.${i}`);
  }

  // Scan in chunks of 40 IPs to avoid network socket/file descriptor exhaustion
  const chunks = chunkArray(ips, 40);
  let foundIp = null;

  try {
    for (let index = 0; index < chunks.length; index++) {
      const chunk = chunks[index];
      console.log(`[SensorController] Scanning chunk ${index + 1}/${chunks.length} (${chunk[0]} - ${chunk[chunk.length - 1]})...`);
      
      const probes = chunk.map(ip => 
        axios.get(`http://${ip}/data`, { timeout: 1200 })
          .then(r => {
            if (r.data && r.data.hr !== undefined) {
              console.log(`[SensorController] ESP32 found at IP: ${ip}`);
              return ip;
            }
            return null;
          })
          .catch(() => null)
      );

      const results = await Promise.all(probes);
      foundIp = results.find(ip => ip !== null);
      
      if (foundIp) {
        break; // Stop scanning once we find it!
      }
    }

    if (foundIp) {
      return res.json({ ip: foundIp });
    }
    
    console.log('[SensorController] ESP32 auto-discovery complete: Device not found.');
    return res.status(404).json({ message: 'ESP32 not found on local network. Please ensure the device is powered on and connected to the same WiFi.' });
  } catch (err) {
    console.error('[SensorController] Error during auto-discovery:', err);
    return res.status(500).json({ message: err.message });
  }
};

module.exports = {
  createReading,
  getReadings,
  getLiveData,
  discoverSensor
};
