// Task 3.2P: the browser makes a GET request to the Express server.
let allDevices = [];

function showMessage(message) {
  const container = document.getElementById('deviceCards');
  container.textContent = '';
  const p = document.createElement('p');
  p.className = 'loading-message';
  p.textContent = message;
  container.appendChild(p);
}

function createCard(device) {
  const column = document.createElement('div');
  column.className = 'col s12 m6 l3';

  const card = document.createElement('article');
  card.className = 'card device-card hoverable';

  const imageFrame = document.createElement('div');
  imageFrame.className = 'device-image-frame';
  const img = document.createElement('img');
  img.src = device.image;
  img.alt = `Illustration of ${device.name.toLowerCase()}`;
  imageFrame.appendChild(img);

  const content = document.createElement('div');
  content.className = 'card-content';
  const category = document.createElement('span');
  category.className = 'device-category';
  category.textContent = device.category;
  const title = document.createElement('h3');
  title.className = 'device-title';
  title.textContent = device.name;
  const description = document.createElement('p');
  description.className = 'device-summary';
  description.textContent = device.summary;

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'btn-flat detail-button';
  button.textContent = 'View checks →';
  button.addEventListener('click', () => showDeviceDetails(device));

  content.append(category, title, description, button);
  card.append(imageFrame, content);
  column.appendChild(card);
  return column;
}

function renderCards(devices) {
  const container = document.getElementById('deviceCards');
  const empty = document.getElementById('emptyMessage');
  container.replaceChildren();
  empty.hidden = devices.length !== 0;
  devices.forEach((device) => container.appendChild(createCard(device)));
}

function showDeviceDetails(device) {
  document.getElementById('modalTitle').textContent = device.name;
  document.getElementById('modalDescription').textContent = device.summary;
  const list = document.getElementById('modalChecks');
  list.replaceChildren();
  device.checks.forEach((check) => {
    const item = document.createElement('li');
    item.textContent = check;
    list.appendChild(item);
  });

  // Materialize modal from the Week 3 practical.
  if (window.M && M.Modal) {
    const modal = M.Modal.getInstance(document.getElementById('deviceModal'));
    modal.open();
  } else {
    // Helpful message when the Materialize CDN is unavailable.
    const checksText = device.checks.map((step, index) => `${index + 1}. ${step}`).join('\n');
    alert(`${device.name}\n\n${checksText}`);
  }
}

async function loadDevices() {
  try {
    const response = await fetch('/api/devices'); // GET /api/devices
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const result = await response.json();
    if (!Array.isArray(result.devices)) throw new Error('Unexpected API response');
    allDevices = result.devices;
    renderCards(allDevices);
  } catch (error) {
    console.error('GET /api/devices failed:', error);
    showMessage('Could not load the guide. Check that the Express server is running, then refresh.');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  if (window.M && M.Modal) M.Modal.init(document.querySelectorAll('.modal'));
  document.getElementById('searchInput').addEventListener('input', (event) => {
    const text = event.target.value.trim().toLowerCase();
    const filtered = allDevices.filter((device) =>
      `${device.name} ${device.category}`.toLowerCase().includes(text)
    );
    renderCards(filtered);
  });
  loadDevices();
});
