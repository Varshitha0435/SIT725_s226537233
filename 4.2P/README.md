# SIT725 Task 4.2P - SafeHandover with MongoDB

This is my Week 4 update of the SafeHandover Device Guide from Task 3.2P. The earlier example kept its four device records in `server.js`. In this version, MongoDB stores the records, and Express reads or updates them with Mongoose. The data, field names and checklist steps are written for a smart-home handover scenario, not the workshop's kitten project.

## What changed in Week 4
- New Mongoose model in `models/HandoverDevice.js` with `deviceCode`, `displayName`, `deviceType`, `illustration`, `handoverNote` and `safetyChecks`.
- `seed.js` inserts four fictional sample devices into MongoDB. Rerunning it does not overwrite checked steps.
- `GET /api/devices` searches database records on the server. Try `?search=camera`.
- `GET /api/devices/CAM-LIVING` returns one device and its checklist.
- `PATCH /api/devices/CAM-LIVING/checks/0` saves a Boolean check status in MongoDB.
- The webpage loads cards from the API and shows saved checklist progress after a refresh.

## Set up and run on Windows
1. Install MongoDB Community Server and Node.js if needed. MongoDB must be running. You can check **Services** (`services.msc`) and look for MongoDB, or use MongoDB Compass at `mongodb://127.0.0.1:27017`.
2. Open a terminal in this `4.2P` folder.
3. Run `npm.cmd install` (or `npm install` if your terminal permits it).
4. Run `npm.cmd run seed` once to add the sample records.
5. Run `npm.cmd start` to start Express.
6. Open `http://localhost:3000` in Chrome.
7. Open `http://localhost:3000/api/devices` to inspect JSON.
8. In the website, choose a device, tick a checklist item, close the popup and refresh. Reopen it; the item should still be checked.
9. In MongoDB Compass, open database `safehandover_week4`, collection `handoverdevices`, and inspect the records.

**If the server cannot connect:** start the MongoDB service and retry. The default database is local; no account or password is required for this classroom-only configuration. Do not expose this unprotected demo to the internet or use it for private information.

Materialize styles and scripts load from a CDN, so an internet connection is needed for the intended popup styling.

## Sample API requests
- `GET http://localhost:3000/api/devices`
- `GET http://localhost:3000/api/devices?search=lock`
- `GET http://localhost:3000/api/devices/CAM-LIVING`
- The webpage sends the PATCH request when a user ticks a checkbox.

## Files
```
4.2P/
  server.js
  seed.js
  models/HandoverDevice.js
  package.json
  .gitignore
  README.md
  public/
    index.html
    css/styles.css
    js/scripts.js
    images/camera.svg
    images/hub.svg
    images/doorbell.svg
    images/lock.svg
```

## Important limitation
This app contains fictional classroom guidance. It does not test physical hardware, verify device ownership, enforce user accounts, or prove that a smart device is secure. A real multi-user application would require authentication, authorisation and a reviewed source of security instructions before deployment.

## Evidence to capture for OnTrack
Take your own screenshots of (1) the running homepage showing four records, (2) MongoDB Compass showing `safehandover_week4 > handoverdevices`, (3) `GET /api/devices` JSON in Chrome, (4) a checklist before and after refresh showing persistence, (5) terminal showing MongoDB connected and Express started, (6) GitHub `4.2P` folder after pushing. Add screenshots and your actual GitHub URL to the supplied Word report, export it as PDF, and upload to OnTrack.
