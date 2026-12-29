const http = require('http');
const PORT = process.env.PORT || 3000;

const reply = (res, status, type, body) => {
  res.writeHead(status, { 'Content-Type': `${type}; charset=utf-8`, 'Cache-Control': 'no-store' });
  res.end(body);
};

http.createServer((req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost');
  if (req.method === 'GET' && pathname === '/') return reply(res, 200, 'text/plain', 'Namaste! Welcome to my Node.js server.');
  if (req.method === 'GET' && pathname === '/about') {
    res.setHeader('X-Custom-Header', 'FSD-Workshop');
    return reply(res, 200, 'text/html', '<!DOCTYPE html><h1>About</h1><p>Server built with http.createServer()</p>');
  }
  if (req.method === 'GET' && pathname === '/info') {
    return reply(res, 200, 'application/json', JSON.stringify({
      server: { node: process.version, platform: process.platform, uptime: process.uptime() },
      request: { method: req.method, url: req.url, headers: req.headers },
    }, null, 2));
  }
  // 201 status code ka demo
  if (req.method === 'POST' && pathname === '/data') return reply(res, 201, 'application/json', '{"message":"Created"}');
  reply(res, 404, 'application/json', '{"error":"404 Not Found"}');
}).listen(PORT, () => console.log(`Server running at http://localhost:${PORT} (port ${PORT})`));
