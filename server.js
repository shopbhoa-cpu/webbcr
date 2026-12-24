// Máy riêng: node server.js rồi mở http://localhost:8787. Lên host: npm start (Node 18+)
const http = require('http');
const fs = require('fs');
const path = require('path');
const API = process.env.API || 'http://185.181.63.89:26347/data';
const PAGE = path.join(__dirname, 'huyet-nguyet-baccarat.html');

http.createServer(async (req, res) => {
  if (req.url.split('?')[0] === '/data') {
    try {
      const r = await fetch(API, { signal: AbortSignal.timeout(7000) });
      const body = await r.text();
      res.writeHead(r.status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(body);
    } catch (e) {
      console.error('Lỗi API:', e.message);
      res.writeHead(502);
      res.end('API error');
    }
    return;
  }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(fs.readFileSync(PAGE));
}).listen(process.env.PORT || 8787, () => console.log('Server đang chạy, cổng ' + (process.env.PORT || 8787)));
