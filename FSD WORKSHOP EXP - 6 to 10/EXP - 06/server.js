const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();

const sendPage = (file, status = 200) => (req, res) => {
  fs.readFile(path.join(__dirname, 'views', file), 'utf8', (err, html) => {
    if (err) return res.status(500).send('File read error');
    res.status(status).type('html').send(html);
  });
};

app.get('/', sendPage('index.html'));
app.get('/about', sendPage('about.html'));
app.get('/contact', sendPage('contact.html'));
app.use(sendPage('404.html', 404));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server: http://localhost:${PORT}`));
