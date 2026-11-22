# SIT725 Task 3.2P - SafeHandover device guide

This is a small Express and Materialize web app for the Week 3 Getting Graphical task. I changed the sample domain from the workshop's kitten cards to a smart-device handover guide.

## Features
- Express serves the static HTML, CSS, JavaScript and original SVG illustrations.
- `GET /api/devices` returns four example smart-device records in JSON.
- Client-side JavaScript uses `fetch('/api/devices')` and creates Materialize-style cards from that response.
- Search filters the visible cards. Clicking **View checks** opens a Materialize modal with sample guidance.
- This is not a device scanner or proof that a device is secure.

## Run on your computer
1. Install Node.js if it is not already installed.
2. Open a terminal in this `3.2P` folder.
3. Run `npm install`.
4. Run `npm start`.
5. Open `http://localhost:3000` to see the page.
6. Open `http://localhost:3000/api/devices` to see the GET API JSON.

An Internet connection is needed for the Materialize CDN stylesheet and script. The page includes basic local styling and a fallback for the detail button.

## Folder structure
```
3.2P/
  server.js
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

## Testing
- Home page shows four cards after GET API returns data.
- Search `hub` shows only the Smart Home Hub card.
- Click **View checks** and confirm the right advice is displayed.
- `GET /api/devices` returns `count: 4` and four device objects.
- Refresh the page. It should load the cards again.

## Screenshots for OnTrack
Capture your **own** running app in your browser, the API JSON, and the GitHub repository folder. Add your own repository link to the PDF evidence document.
