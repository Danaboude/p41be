// Serve a finished static build on localhost so SEO tools can test it before release.
// Usage: node serve.mjs <build-folder> [port]     No dependencies.
// Clean URLs (/about -> about/index.html), real 404 status, gzip, correct content types.
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { gzipSync } from 'node:zlib';

const root = resolve(process.argv[2] || 'dist');
const port = Number(process.argv[3] || 4300);
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.md': 'text/markdown; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8', '.vtt': 'text/vtt; charset=utf-8', '.svg': 'image/svg+xml',
  '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif',
  '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.mp4': 'video/mp4'
};
const TEXT = /^(text|application\/(json|xml))|svg/;
const cache = new Map();

const isFile = f => existsSync(f) && statSync(f).isFile();
function find(path) {
  const file = normalize(join(root, path));
  if (file !== root && !file.startsWith(root + sep)) return null; // stay inside the build folder
  return [file, join(file, 'index.html'), file + '.html'].find(isFile) || null;
}

createServer((req, res) => {
  let path;
  try { path = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { res.writeHead(400).end(); return; }
  let file = find(path);
  const status = file ? 200 : 404;
  if (!file) file = find('/404.html');
  if (!file) { res.writeHead(404, { 'Content-Type': 'text/plain' }).end('Not found'); return; }
  const type = TYPES[extname(file).toLowerCase()] || 'application/octet-stream';
  const headers = { 'Content-Type': type, 'Cache-Control': 'no-cache' };
  // The change time is part of the key, so a new build in the same folder is never answered with old files.
  const version = file + '|' + statSync(file).mtimeMs;
  if (!cache.has(version)) cache.set(version, readFileSync(file));
  let body = cache.get(version);
  if (TEXT.test(type) && /gzip/.test(req.headers['accept-encoding'] || '')) {
    const key = version + '|gz';
    if (!cache.has(key)) cache.set(key, gzipSync(body));
    body = cache.get(key);
    headers['Content-Encoding'] = 'gzip';
    headers['Vary'] = 'Accept-Encoding';
  }
  headers['Content-Length'] = body.length;
  res.writeHead(status, headers).end(req.method === 'HEAD' ? undefined : body);
}).listen(port, '127.0.0.1', () => console.log(`Serving ${root} on http://localhost:${port}`));
