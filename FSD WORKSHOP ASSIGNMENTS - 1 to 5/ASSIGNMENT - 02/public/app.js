const form = document.getElementById('form');
const shelf = document.getElementById('shelf');
const search = document.getElementById('search');
const message = document.getElementById('message');
let books = [], editId = null;

async function api(url, method = 'GET', body) {
  const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: body && JSON.stringify(body) });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error);
  return data;
}

// textContent use kiya hai taaki user input HTML ki tarah run na ho
const el = (tag, text, parent) => {
  const node = document.createElement(tag);
  node.textContent = text;
  parent.append(node);
  return node;
};

function render() {
  const q = search.value.toLowerCase();
  const list = books.filter((b) => `${b.title} ${b.author}`.toLowerCase().includes(q));
  shelf.replaceChildren();
  if (!list.length) el('p', 'No books found.', shelf);
  list.forEach((b) => {
    const card = el('article', '', shelf);
    card.className = 'book';
    el('h3', b.title, card);
    el('p', `${b.author}, ${b.year}`, card);
    el('p', `Copies: ${b.copies}`, card);
    el('button', 'Edit', card).onclick = () => startEdit(b);
    const del = el('button', 'Delete', card);
    del.className = 'delete';
    del.onclick = () => remove(b);
  });
  document.getElementById('summary').textContent = `${books.length} titles, ${books.reduce((s, b) => s + b.copies, 0)} copies`;
}

async function load() { books = await api('/api/books'); render(); }

function setMode(id) {
  editId = id;
  document.getElementById('formTitle').textContent = id ? 'Edit book' : 'Add a book';
  document.getElementById('saveBtn').textContent = id ? 'Save changes' : 'Add book';
  document.getElementById('cancelBtn').hidden = !id;
}

function startEdit(b) {
  setMode(b.id);
  ['title', 'author', 'year', 'copies'].forEach((k) => (form.elements[k].value = b[k]));
  form.scrollIntoView();
}

async function remove(b) {
  if (!confirm(`Delete "${b.title}"?`)) return;
  try {
    await api(`/api/books/${b.id}`, 'DELETE');
    if (editId === b.id) { setMode(null); form.reset(); }
    message.textContent = 'Book deleted';
    await load();
  } catch (e) { message.textContent = e.message; }
}

form.onsubmit = async (e) => {
  e.preventDefault();
  try {
    const data = Object.fromEntries(new FormData(form));
    await api(editId ? `/api/books/${editId}` : '/api/books', editId ? 'PUT' : 'POST', data);
    message.textContent = editId ? 'Changes saved' : 'Book added';
    setMode(null); form.reset();
    await load();
  } catch (err) { message.textContent = err.message; }
};
document.getElementById('cancelBtn').onclick = () => { setMode(null); form.reset(); };
search.oninput = render;
load().catch((e) => (message.textContent = e.message));
