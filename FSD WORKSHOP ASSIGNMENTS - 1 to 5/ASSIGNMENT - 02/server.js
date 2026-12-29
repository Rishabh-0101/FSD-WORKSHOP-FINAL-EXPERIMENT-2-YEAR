const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// data books.json me save hota hai, restart ke baad bhi rehta hai
const FILE = path.join(__dirname, 'books.json');
let books = JSON.parse(fs.readFileSync(FILE, 'utf8'));
const save = () => fs.writeFileSync(FILE, JSON.stringify(books, null, 2));

const clean = (b = {}) => {
  const book = { title: String(b.title || '').trim(), author: String(b.author || '').trim(), year: Number(b.year), copies: Number(b.copies) };
  const ok = book.title && book.author && Number.isInteger(book.year) && book.year > 0 && Number.isInteger(book.copies) && book.copies >= 0;
  return ok ? book : null;
};

app.get('/api/books', (req, res) => res.json(books));
app.post('/api/books', (req, res) => {
  const data = clean(req.body);
  if (!data) return res.status(400).json({ error: 'Fill every field with a valid value.' });
  const book = { id: Math.max(0, ...books.map((b) => b.id)) + 1, ...data };
  books.push(book); save();
  res.status(201).json(book);
});
app.put('/api/books/:id', (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ error: 'Book not found.' });
  const data = clean(req.body);
  if (!data) return res.status(400).json({ error: 'Fill every field with a valid value.' });
  Object.assign(book, data); save();
  res.json(book);
});
app.delete('/api/books/:id', (req, res) => {
  if (!books.some((b) => b.id === Number(req.params.id))) return res.status(404).json({ error: 'Book not found.' });
  books = books.filter((b) => b.id !== Number(req.params.id)); save();
  res.json({ message: 'Book deleted' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Library: http://localhost:${PORT}`));
