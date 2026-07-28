const http = require('http');
const fs = require('fs');
const path = require('path');

const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png' };

http.createServer((request, response) => {
  const pathname = decodeURIComponent(request.url.split('?')[0]);
  const file = path.join(__dirname, pathname === '/' ? 'index.html' : pathname);
  fs.readFile(file, (error, data) => {
    if (error) {
      response.writeHead(404);
      response.end('Não encontrado');
      return;
    }
    response.setHeader('Content-Type', types[path.extname(file)] || 'application/octet-stream');
    response.end(data);
  });
}).listen(8080, '127.0.0.1', () => console.log('http://127.0.0.1:8080'));
