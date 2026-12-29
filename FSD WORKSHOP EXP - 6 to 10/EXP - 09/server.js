require('dotenv').config({ path: require('path').join(__dirname, '.env') });
const express = require('express');
const connectDB = require('./config/db');

const app = express();
app.use(express.json());
app.use('/students', require('./routes/studentRoutes'));
app.use((req, res) => res.status(404).json({ error: 'Route not found' }));
app.use((err, req, res, next) => res.status(err.status || 500).json({ error: err.message }));

const PORT = process.env.PORT || 3000;
connectDB()
  .then(() => app.listen(PORT, () => console.log(`API: http://localhost:${PORT}/students`)))
  .catch((e) => { console.error('DB connection failed:', e.message); process.exit(1); });
