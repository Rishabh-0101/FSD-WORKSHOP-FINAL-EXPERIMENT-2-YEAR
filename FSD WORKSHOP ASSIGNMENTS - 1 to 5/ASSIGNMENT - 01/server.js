const express = require('express');
const app = express();
app.use(express.json());

let products = [
  { id: 1, name: 'Laptop', category: 'electronics', price: 55000, quantity: 5 },
  { id: 2, name: 'Notebook', category: 'stationery', price: 60, quantity: 100 },
];
let nextId = 3;

const validate = (b = {}) =>
  typeof b.name === 'string' && b.name.trim() && typeof b.category === 'string' && b.category.trim() &&
  Number.isFinite(b.price) && b.price >= 0 && Number.isInteger(b.quantity) && b.quantity >= 0;
const BAD = { error: 'name, category (text), price, quantity (positive number) required' };
const pick = ({ name, category, price, quantity }) => ({ name, category, price, quantity });
const notFound = (res, id) => res.status(404).json({ error: `Product with ID ${id} not found` });

app.get('/products', (req, res) => res.json(products));

app.get('/products/category/:category', (req, res) => {
  const list = products.filter((p) => p.category.toLowerCase() === req.params.category.toLowerCase());
  if (!list.length) return res.status(404).json({ error: `Category '${req.params.category}' not found` });
  res.json(list);
});

app.get('/products/:id', (req, res) => {
  const p = products.find((x) => x.id === Number(req.params.id));
  p ? res.json(p) : notFound(res, req.params.id);
});

app.post('/products', (req, res) => {
  if (!validate(req.body)) return res.status(400).json(BAD);
  const p = { id: nextId++, ...pick(req.body) };
  products.push(p);
  res.status(201).json(p);
});

app.put('/products/:id', (req, res) => {
  const p = products.find((x) => x.id === Number(req.params.id));
  if (!p) return notFound(res, req.params.id);
  const updated = { ...p, ...req.body, id: p.id };
  if (!validate(updated)) return res.status(400).json(BAD);
  Object.assign(p, pick(updated));
  res.json(p);
});

app.delete('/products/:id', (req, res) => {
  const i = products.findIndex((x) => x.id === Number(req.params.id));
  if (i === -1) return notFound(res, req.params.id);
  res.json({ message: 'Product deleted', product: products.splice(i, 1)[0] });
});

app.use((err, req, res, next) => res.status(400).json({ error: 'Invalid JSON' }));
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API: http://localhost:${PORT}/products`));
