import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const root = new URL('./dist/', import.meta.url);
const types = { html: 'text/html', css: 'text/css', js: 'text/javascript', jpg:'image/jpeg', glb:'model/gltf-binary', txt:'text/plain', wav:'audio/wav', hdr:'application/octet-stream' };
createServer(async (request, response) => {
  const path = new URL(request.url, 'http://localhost').pathname.slice(1) || 'index.html';
  if (!/^(?:(?:assets|vendor|vendor\/(?:loaders|utils|environments))\/)?[\w.-]+\.(html|css|js|jpg|glb|txt|wav|hdr)$/.test(path)) {
    response.writeHead(404).end();
    return;
  }
  try {
    const contents = await readFile(new URL(path, root));
    response.writeHead(200, { 'Content-Type': types[path.split('.').at(-1)] }).end(contents);
  } catch {
    response.writeHead(404).end();
  }
}).listen(5173, '127.0.0.1', () => console.log('http://127.0.0.1:5173/'));
