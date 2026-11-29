// Full name: Adam [ADD YOUR FULL NAME]
// IV-BSIT C | N6 | 2026-11-22
const http = require('node:http');
let students = [
  {
    "id": 1,
    "name": "Arlo",
    "average": 82
  },
  {
    "id": 2,
    "name": "Belle",
    "average": 90
  },
  {
    "id": 3,
    "name": "Cody",
    "average": 76
  }
];
let nextId = 4;

function reply(response, status, data) {
  // Header is set by middleware.
  response.statusCode = status;
  response.end(JSON.stringify(data));
}

function valid(data) {
  return data && typeof data === 'object' && !Array.isArray(data) && typeof data.name === 'string' && data.name.trim() && typeof data.average === 'number' && Number.isFinite(data.average) && data.average >= 0 && data.average <= 100;
}

// Read a small JSON body, then continue with the supplied callback.
function readBody(request, response, done) {
  let text = '';
  let tooLarge = false;
  request.setEncoding('utf8');
  request.on('data', chunk => {
    if (tooLarge) return;
    text += chunk;
    if (text.length > 10000) {
      tooLarge = true;
      reply(response, 413, { message: 'Body too large' });
    }
  });
  request.on('end', () => {
    if (tooLarge) return;
    let data;
    try { data = JSON.parse(text); }
    catch { return reply(response, 400, { message: 'Invalid JSON' }); }
    if (!valid(data)) return reply(response, 400, { message: 'Supply valid name and average fields' });
    done({ name: data.name.trim(), average: data.average });
  });
  request.on('error', () => {
    if (!response.writableEnded) reply(response, 400, { message: 'Request could not be read' });
  });
}

function route(request, response) {
  const parts = request.url.split('?')[0].split('/').filter(Boolean);
  if (parts[0] !== 'api' || parts[1] !== 'students' || parts.length > 3) return reply(response, 404, { message: 'Route not found' });
  const id = parts[2] === undefined ? null : Number(parts[2]);
  if (id !== null && (!Number.isInteger(id) || id < 1)) return reply(response, 404, { message: 'Invalid item ID' });
  const index = students.findIndex(item => item.id === id);
  if (request.method === 'GET') { if (id === null) return reply(response, 200, students);
      if (index < 0) return reply(response, 404, { message: 'Item not found' });
      return reply(response, 200, students[index]); }
  else if (request.method === 'POST') { if (id !== null) return reply(response, 405, { message: 'POST uses the collection URL' });
      return readBody(request, response, data => {
        const item = { id: nextId++, ...data };
        students.push(item);
        reply(response, 201, item);
      }); }
  else if (request.method === 'PUT') { if (id === null) return reply(response, 405, { message: 'PUT requires an ID' });
      if (index < 0) return reply(response, 404, { message: 'Item not found' });
      return readBody(request, response, data => {
        students[index] = { id, ...data };
        reply(response, 200, students[index]);
      }); }
  else if (request.method === 'DELETE') { if (id === null) return reply(response, 405, { message: 'DELETE requires an ID' });
      if (index < 0) return reply(response, 404, { message: 'Item not found' });
      const removed = students.splice(index, 1)[0];
      return reply(response, 200, { message: 'Deleted', item: removed }); }
  else reply(response, 405, { message: 'Unsupported method' });
}
function logger(req, res, next) {
  console.log(new Date().toISOString(), req.method, req.url);
  next();
}
function jsonHeader(req, res, next) {
  res.setHeader('Content-Type', 'application/json');
  next();
}
const server = http.createServer((req, res) => {
  logger(req, res, () => jsonHeader(req, res, () => route(req, res)));
});
server.on('error', error => console.log('Server error:', error.message));
if (require.main === module) server.listen(8002, () => console.log('Kyerbie Adam Bautista | IV-BSIT C | N6 | http://localhost:8002'));
module.exports = server;
