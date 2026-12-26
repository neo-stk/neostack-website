// Serves the built site for the browser tests: `base` is its address on a free local port.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = path.resolve(process.env.DIST_DIR || path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist'));

const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.ico': 'image/x-icon' };
export const server = http.createServer((req, res) => {
	let p = decodeURIComponent(req.url.split('?')[0]);
	if (p.endsWith('/')) p += 'index.html';
	fs.readFile(path.join(dist, p), (err, data) => {
		if (err) { res.writeHead(404); return res.end('not found'); }
		res.writeHead(200, { 'content-type': TYPES[path.extname(p)] || 'application/octet-stream' });
		res.end(data);
	});
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
export const base = `http://127.0.0.1:${server.address().port}`;
