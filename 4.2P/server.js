// SIT725 Task 4.2P - database-backed SafeHandover example.
const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const HandoverDevice = require('./models/HandoverDevice');

const app = express();
const PORT = process.env.PORT || 3000;
const DB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/safehandover_week4';

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

function checkCounts(device) {
  const completed = device.safetyChecks.filter((check) => check.completed).length;
  return { completed, total: device.safetyChecks.length };
}

function toCard(device) {
  return {
    deviceCode: device.deviceCode,
    displayName: device.displayName,
    deviceType: device.deviceType,
    illustration: device.illustration,
    handoverNote: device.handoverNote,
    ...checkCounts(device)
  };
}

// Escape a user's search words before using them with MongoDB's regex filter.
function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Search and progress counting happen on the server, not inside browser arrays.
app.get('/api/devices', async (req, res) => {
  try {
    const search = typeof req.query.search === 'string' ? req.query.search.trim().slice(0, 60) : '';
    const filter = search ? {
      $or: [
        { displayName: { $regex: escapeRegex(search), $options: 'i' } },
        { deviceType: { $regex: escapeRegex(search), $options: 'i' } }
      ]
    } : {};
    const devices = await HandoverDevice.find(filter).sort({ deviceCode: 1 }).lean();
    res.json({ devices: devices.map(toCard), count: devices.length });
  } catch (error) {
    console.error('Could not list devices:', error.message);
    res.status(500).json({ message: 'Could not load devices from the database.' });
  }
});

app.get('/api/devices/:deviceCode', async (req, res) => {
  try {
    const device = await HandoverDevice.findOne({ deviceCode: req.params.deviceCode }).lean();
    if (!device) return res.status(404).json({ message: 'Device not found.' });
    res.json({ ...toCard(device), safetyChecks: device.safetyChecks });
  } catch (error) {
    console.error('Could not load device:', error.message);
    res.status(500).json({ message: 'Could not load this device.' });
  }
});

// Updating a check demonstrates real persistence after refreshing the page.
// Only one known Boolean field is accepted; arbitrary database fields are not written.
app.patch('/api/devices/:deviceCode/checks/:index', async (req, res) => {
  const index = Number(req.params.index);
  if (!Number.isInteger(index) || index < 0 || index > 20 || typeof req.body?.completed !== 'boolean') {
    return res.status(400).json({ message: 'A valid check number and completed value are required.' });
  }
  try {
    const device = await HandoverDevice.findOne({ deviceCode: req.params.deviceCode });
    if (!device) return res.status(404).json({ message: 'Device not found.' });
    if (index >= device.safetyChecks.length) return res.status(404).json({ message: 'Check not found.' });
    device.safetyChecks[index].completed = req.body.completed;
    await device.save();
    res.json({ message: 'Saved to MongoDB.', ...checkCounts(device) });
  } catch (error) {
    console.error('Could not save check:', error.message);
    res.status(500).json({ message: 'Could not save this change.' });
  }
});

async function start() {
  try {
    await mongoose.connect(DB_URI, { serverSelectionTimeoutMS: 5000 });
    console.log('Connected to MongoDB: safehandover_week4');
    app.listen(PORT, () => console.log(`SafeHandover Week 4 running at http://localhost:${PORT}`));
  } catch (error) {
    console.error('MongoDB connection failed. Start MongoDB, then try npm start again.');
    console.error(error.message);
    process.exitCode = 1;
  }
}

if (require.main === module) start();
module.exports = { app, checkCounts, toCard, escapeRegex };
