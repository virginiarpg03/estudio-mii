// Servidor local para probar la web en un navegador.   Uso:  node herramientas/servir.mjs [puerto]
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), puerto = +process.argv[2] || 8790;
const tipos = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json' };
http.createServer((q, r) => { let f; try { f = path.join(raiz, decodeURIComponent(new URL(q.url, 'http://x').pathname)); } catch { r.writeHead(400).end(); return; }
  if (f !== raiz && !f.startsWith(raiz + path.sep)) { r.writeHead(403).end(); return; } if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  fs.readFile(f, (e, d) => e ? r.writeHead(404).end('No existe') : r.writeHead(200, { 'Content-Type': (tipos[path.extname(f)] || 'application/octet-stream') + '; charset=utf-8', 'Cache-Control': 'no-store' }).end(d));
}).listen(puerto, '127.0.0.1', () => console.log('http://127.0.0.1:' + puerto + '/'));
