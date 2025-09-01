const ACCOUNTS_FILE = NL_PATH + '/accounts.json';
let accounts = [];

async function loadAccounts() {
  try {
    const data = await Neutralino.filesystem.readFile(ACCOUNTS_FILE);
    accounts = JSON.parse(data);
  } catch (e) {
    accounts = [];
  }
}

async function saveAccounts() {
  await Neutralino.filesystem.writeFile(ACCOUNTS_FILE, JSON.stringify(accounts, null, 2));
}

function renderAccounts() {
  const list = document.getElementById('accounts');
  list.innerHTML = '';
  for (const username of accounts) {
    const li = document.createElement('li');
    li.textContent = username;
    const btn = document.createElement('button');
    btn.textContent = 'Open';
    btn.addEventListener('click', () => openAccount(username));
    li.appendChild(btn);
    list.appendChild(li);
  }
}

async function openAccount(username) {
  const profileDir = NL_PATH + '/profiles/' + username;
  try {
    await Neutralino.filesystem.createDirectory(profileDir);
  } catch (e) {
    // directory may already exist
  }
  await Neutralino.os.execCommand(`chrome --user-data-dir="${profileDir}" https://www.roblox.com/home`);
}

async function addAccount(username) {
  if (!accounts.includes(username)) {
    accounts.push(username);
    await saveAccounts();
    renderAccounts();
  }
}

async function init() {
  await Neutralino.init();
  await loadAccounts();
  renderAccounts();
  const form = document.getElementById('addForm');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const input = document.getElementById('username');
    const name = input.value.trim();
    if (name) {
      await addAccount(name);
    }
    input.value = '';
  });
}

Neutralino.events.on('ready', init);
