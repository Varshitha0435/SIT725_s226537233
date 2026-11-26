// Week 4: the browser requests records and saves changes through Express.
// Search, device lookup, and checklist changes are handled on the server.
const cardContainer = document.getElementById('deviceCards');
const searchInput = document.getElementById('searchInput');
const emptyMessage = document.getElementById('emptyMessage');
const saveMessage = document.getElementById('saveMessage');
let activeCode = null;
let searchTimer = null;

function showMessage(text) {
  cardContainer.replaceChildren();
  const para = document.createElement('p');
  para.className = 'loading-message';
  para.textContent = text;
  cardContainer.appendChild(para);
}

function makeCard(device) {
  const col = document.createElement('div');
  col.className = 'col s12 m6 l3';
  const card = document.createElement('article');
  card.className = 'card device-card hoverable';
  const frame = document.createElement('div');
  frame.className = 'device-image-frame';
  const img = document.createElement('img');
  img.src = device.illustration;
  img.alt = `Illustration of ${device.displayName.toLowerCase()}`;
  frame.appendChild(img);

  const content = document.createElement('div');
  content.className = 'card-content';
  const type = document.createElement('span');
  type.className = 'device-category';
  type.textContent = device.deviceType;
  const title = document.createElement('h3');
  title.className = 'device-title';
  title.textContent = device.displayName;
  const note = document.createElement('p');
  note.className = 'device-summary';
  note.textContent = device.handoverNote;
  const count = document.createElement('p');
  count.className = 'device-count';
  count.textContent = `${device.completed} of ${device.total} handover checks completed`;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'btn-flat detail-button';
  button.textContent = 'Open checklist →';
  button.addEventListener('click', () => openChecklist(device.deviceCode));
  content.append(type, title, note, count, button);
  card.append(frame, content);
  col.appendChild(card);
  return col;
}

async function loadDevices() {
  try {
    const term = searchInput.value.trim();
    const url = `/api/devices?search=${encodeURIComponent(term)}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error(`GET failed (${response.status})`);
    const result = await response.json();
    cardContainer.replaceChildren();
    result.devices.forEach((device) => cardContainer.appendChild(makeCard(device)));
    emptyMessage.hidden = result.devices.length !== 0;
  } catch (error) {
    console.error(error);
    emptyMessage.hidden = true;
    showMessage('Could not load devices. Check the server and MongoDB connection.');
  }
}

function renderChecklist(device) {
  document.getElementById('modalTitle').textContent = device.displayName;
  document.getElementById('modalDescription').textContent = device.handoverNote;
  const list = document.getElementById('modalChecks');
  list.replaceChildren();
  device.safetyChecks.forEach((check, index) => {
    const item = document.createElement('li');
    const label = document.createElement('label');
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.checked = check.completed;
    const caption = document.createElement('span');
    caption.textContent = check.instruction;
    label.append(input, caption);
    item.appendChild(label);
    list.appendChild(item);
    input.addEventListener('change', async () => {
      input.disabled = true;
      saveMessage.textContent = 'Saving to MongoDB...';
      const requestedValue = input.checked;
      try {
        const response = await fetch(`/api/devices/${encodeURIComponent(activeCode)}/checks/${index}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ completed: requestedValue })
        });
        if (!response.ok) throw new Error('Save failed');
        const result = await response.json();
        saveMessage.textContent = `Saved: ${result.completed} of ${result.total} checks completed.`;
        await loadDevices();
      } catch (error) {
        input.checked = !requestedValue;
        saveMessage.textContent = 'Could not save. Try again.';
      } finally {
        input.disabled = false;
      }
    });
  });
}

async function openChecklist(code) {
  saveMessage.textContent = '';
  try {
    const response = await fetch(`/api/devices/${encodeURIComponent(code)}`);
    if (!response.ok) throw new Error('Device not found');
    const device = await response.json();
    activeCode = code;
    renderChecklist(device);
    const instance = M.Modal.getInstance(document.getElementById('deviceModal'));
    instance.open();
  } catch (error) {
    showMessage('Could not open this checklist.');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  if (window.M && M.Modal) M.Modal.init(document.querySelectorAll('.modal'));
  searchInput.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(loadDevices, 250);
  });
  loadDevices();
});
