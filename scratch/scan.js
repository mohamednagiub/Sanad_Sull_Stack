const http = require('http');

const subnet = '192.168.1';
console.log(`Scanning subnet ${subnet}.x for active web servers on port 80...`);

const checkIp = (ip) => {
  return new Promise((resolve) => {
    const req = http.get(`http://${ip}/data`, { timeout: 800 }, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          resolve({ ip, success: true, data: json });
        } catch (e) {
          resolve({ ip, success: true, raw: data });
        }
      });
    });

    req.on('error', () => {
      resolve({ ip, success: false });
    });

    req.on('timeout', () => {
      req.destroy();
      resolve({ ip, success: false });
    });
  });
};

const run = async () => {
  const promises = [];
  for (let i = 1; i <= 254; i++) {
    promises.push(checkIp(`${subnet}.${i}`));
  }
  
  // Process in chunks of 30 to avoid socket exhaustion
  const chunkSize = 30;
  const results = [];
  for (let i = 0; i < promises.length; i += chunkSize) {
    const chunk = promises.slice(i, i + chunkSize);
    const chunkRes = await Promise.all(chunk);
    results.push(...chunkRes);
  }

  const active = results.filter(r => r.success);
  console.log('\n--- Scan Results ---');
  if (active.length === 0) {
    console.log('No devices responded on /data');
  } else {
    active.forEach(r => {
      console.log(`IP: ${r.ip} responded! Data:`, r.data || r.raw);
    });
  }
};

run();
