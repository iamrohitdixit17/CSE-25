import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';

const root = process.cwd();
const port = Number(process.env.PORT || 5173);
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8' };

createServer(async (request, response) => {
  try {
    const path = request.url === '/' ? '/index.html' : request.url?.split('?')[0] || '/index.html';
    const filePath = normalize(join(root, path));
    if (!filePath.startsWith(root)) throw new Error('No directory traversal in this laboratory.');
    const file = await readFile(filePath);
    response.writeHead(200, { 'content-type': types[extname(filePath)] || 'text/plain; charset=utf-8' });
    response.end(file);
  } catch {
    const file = await readFile(join(root, 'index.html'));
    response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    response.end(file);
  }
}).listen(port, '0.0.0.0', () => console.log(`USELESSAI™ laboratory: http://localhost:${port}`));
