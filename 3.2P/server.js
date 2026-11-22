// SIT725 Task 3.2P: Express server + one GET REST endpoint.
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

// Sample handover guidance for a classroom exercise.
// The app does not inspect physical devices or verify account ownership.
const devices = [
  {
    id: 1,
    name: 'Indoor Security Camera',
    category: 'Camera',
    image: '/images/camera.svg',
    summary: 'A camera may have cloud recordings and access shared with other people.',
    checks: [
      'Save any recordings you want to keep before resetting.',
      'Remove the camera from the linked account using its official app.',
      'Review shared users and follow the manufacturer reset instructions.'
    ]
  },
  {
    id: 2,
    name: 'Smart Home Hub',
    category: 'Hub',
    image: '/images/hub.svg',
    summary: 'Other devices may rely on a hub, so check their connections first.',
    checks: [
      'List the devices currently connected to the hub.',
      'Check whether resetting the hub affects their setup.',
      'Follow the manufacturer steps for removing the hub from your account.'
    ]
  },
  {
    id: 3,
    name: 'Video Doorbell',
    category: 'Doorbell',
    image: '/images/doorbell.svg',
    summary: 'A doorbell may have saved video and an ownership-transfer process.',
    checks: [
      'Review and save any video history you need.',
      'Remove shared access and follow the official ownership-transfer steps.',
      'Ask the new owner to confirm that device setup works.'
    ]
  },
  {
    id: 4,
    name: 'Smart Door Lock',
    category: 'Lock',
    image: '/images/lock.svg',
    summary: 'Digital keys and shared users should be checked during a handover.',
    checks: [
      'Review digital keys and any shared access permissions.',
      'Confirm that a physical key or safe entry method is available.',
      'Follow the official instructions to reset or transfer the lock.'
    ]
  }
];

app.get('/api/devices', (req, res) => {
  res.json({ count: devices.length, devices });
});

app.listen(PORT, () => {
  console.log(`SafeHandover demo running at http://localhost:${PORT}`);
});
