// Full name: Adam [ADD YOUR FULL NAME]
// IV-BSIT C | N4 | 2026-11-22
const http = require('node:http');
const server = http.createServer((req, res) => {
  const url = req.url.split('?')[0];
  let title, message;
  let status = 200;
  if (url === '/') { title = 'Adam - Home'; message = 'Kyerbie Adam Bautista | IV-BSIT C'; }
  else if (url === '/about') { title = 'About Adam'; message = 'I am an IT student practicing HTTP routing.'; }
  else if (url === '/contact') { title = 'Contact Adam'; message = 'Contact: adam@gmail.com'; }
  else { title = '404'; message = 'Page not found'; status = 404; }

  res.writeHead(status, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${title}</title></head>
    <body><p>Kyerbie Adam Bautista | IV-BSIT C | N4</p><h1>${title}</h1><p>${message}</p>
    <a href="/">Home</a> | <a href="/about">About</a> | <a href="/contact">Contact</a><p>Status: ${status}</p></body></html>`);
});
server.on('error', error => console.log('Server error:', error.message));
if (require.main === module) server.listen(8000, () => console.log('Kyerbie Adam Bautista | N4 running at http://localhost:8000'));
module.exports = server;
