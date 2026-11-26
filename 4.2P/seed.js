// Run once with: npm run seed
// These are fictional sample records for the SafeHandover classroom project.
const mongoose = require('mongoose');
const HandoverDevice = require('./models/HandoverDevice');
const DB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/safehandover_week4';

const sampleDevices = [
  {
    deviceCode: 'CAM-LIVING',
    displayName: 'Living Room Camera',
    deviceType: 'Camera',
    illustration: '/images/camera.svg',
    handoverNote: 'Recordings and guest permissions may remain linked to the previous owner.',
    safetyChecks: [
      { instruction: 'Save any recordings you need to keep.', completed: false },
      { instruction: 'Check and remove guest access using the official app.', completed: false },
      { instruction: 'Follow the camera maker’s account-removal steps.', completed: false }
    ]
  },
  {
    deviceCode: 'HUB-MAIN',
    displayName: 'Main Smart Home Hub',
    deviceType: 'Hub',
    illustration: '/images/hub.svg',
    handoverNote: 'Other household devices might still depend on this hub.',
    safetyChecks: [
      { instruction: 'Write down which devices connect through this hub.', completed: false },
      { instruction: 'Check whether removing the hub will break automations.', completed: false },
      { instruction: 'Remove the hub from the old account using official instructions.', completed: false }
    ]
  },
  {
    deviceCode: 'BELL-FRONT',
    displayName: 'Front Door Video Bell',
    deviceType: 'Doorbell',
    illustration: '/images/doorbell.svg',
    handoverNote: 'Video history and access for family members need a separate review.',
    safetyChecks: [
      { instruction: 'Review old video clips before transferring the device.', completed: false },
      { instruction: 'Remove previous shared users and permissions.', completed: false },
      { instruction: 'Check the manufacturer ownership-transfer process.', completed: false }
    ]
  },
  {
    deviceCode: 'LOCK-SIDE',
    displayName: 'Side Entrance Smart Lock',
    deviceType: 'Lock',
    illustration: '/images/lock.svg',
    handoverNote: 'Old digital keys could allow entry if they are not removed.',
    safetyChecks: [
      { instruction: 'Review digital keys and temporary guest codes.', completed: false },
      { instruction: 'Confirm that a physical backup entry method exists.', completed: false },
      { instruction: 'Use the maker’s instructions to transfer or reset access.', completed: false }
    ]
  }
];

async function seed() {
  try {
    await mongoose.connect(DB_URI, { serverSelectionTimeoutMS: 5000 });
    // Insert missing devices only. Rerunning seed will not erase saved check progress.
    for (const device of sampleDevices) {
      await HandoverDevice.updateOne(
        { deviceCode: device.deviceCode },
        { $setOnInsert: device },
        { upsert: true, runValidators: true }
      );
    }
    console.log('Seed complete: four SafeHandover sample devices are available.');
  } catch (error) {
    console.error('Could not seed MongoDB:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

if (require.main === module) seed();
module.exports = { sampleDevices };
