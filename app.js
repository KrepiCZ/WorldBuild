const STORAGE_KEY = 'worldbuild.worlds';

const dialog = document.getElementById('new-world-dialog');
const form = document.getElementById('new-world-form');
const nameInput = document.getElementById('world-name');
const idInput = document.getElementById('world-id');
const errorText = document.getElementById('form-error');
const message = document.getElementById('message');

let idEditedByUser = false;

function loadWorlds() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveWorlds(worlds) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(worlds));
}

// "Středozemě 2" -> "stredozeme-2"
function slugify(text) {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

document.getElementById('open-new-world').addEventListener('click', () => {
  form.reset();
  errorText.textContent = '';
  idEditedByUser = false;
  dialog.showModal();
  nameInput.focus();
});

document.getElementById('cancel-new-world').addEventListener('click', () => {
  dialog.close();
});

// Předvyplní ID podle názvu, dokud ho uživatel nezmění sám.
nameInput.addEventListener('input', () => {
  if (!idEditedByUser) idInput.value = slugify(nameInput.value);
});

idInput.addEventListener('input', () => {
  idEditedByUser = idInput.value !== '';
});

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = nameInput.value.trim();
  const id = idInput.value.trim();
  const worlds = loadWorlds();

  if (!name) {
    errorText.textContent = 'Zadejte název světa.';
    nameInput.focus();
    return;
  }
  if (!id) {
    errorText.textContent = 'Zadejte ID světa.';
    idInput.focus();
    return;
  }
  if (!/^[a-z0-9-]+$/.test(id)) {
    errorText.textContent = 'ID smí obsahovat jen malá písmena bez diakritiky, číslice a pomlčky.';
    idInput.focus();
    return;
  }
  if (worlds.some((world) => world.id === id)) {
    errorText.textContent = `Svět s ID „${id}“ už existuje.`;
    idInput.focus();
    return;
  }

  worlds.push({ id, name, created: new Date().toISOString() });
  saveWorlds(worlds);
  dialog.close();
  message.textContent = `Svět „${name}“ byl vytvořen.`;
});
