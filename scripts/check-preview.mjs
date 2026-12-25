import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, sep, extname } from 'node:path';
const root = resolve('dist');
createServer(async (req, res) => {
    try {
        if (req.headers.host !== '127.0.0.1:4317') return res.writeHead(403).end();
        if (req.method !== 'GET') return res.writeHead(405).end();
        const pathname = new URL(req.url, 'http://127.0.0.1:4317').pathname;
        if (['/meet', '/meet/'].includes(pathname)) return res.writeHead(301, { location: '/contact/' }).end();
        if (pathname === '/__checks/')
            return res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }).end(await readFile('scripts/browser-check.html'));
        const path = resolve(root, '.' + pathname + (pathname.endsWith('/') ? 'index.html' : ''));
        if (!path.startsWith(root + sep)) return res.writeHead(403).end();
        let file = await readFile(path);
        if (path.endsWith('.html'))
            file = file
                .toString()
                .replace(
                    '<head>',
                    `<head><script>window.testErrors=[];addEventListener('error',e=>testErrors.push(e.message));addEventListener('unhandledrejection',e=>testErrors.push(String(e.reason)));const reportError=console.error;console.error=(...v)=>{testErrors.push(v.join(' '));reportError(...v)};</script>`
                );
        res.writeHead(200, {
            'Content-Type':
                {
                    '.html': 'text/html; charset=utf-8',
                    '.css': 'text/css',
                    '.js': 'text/javascript',
                    '.svg': 'image/svg+xml',
                    '.webp': 'image/webp',
                    '.woff2': 'font/woff2'
                }[extname(path)] || 'application/octet-stream'
        }).end(file);
    } catch (e) {
        res.writeHead(e.status || 404).end();
    }
}).listen(4317, '127.0.0.1', () => console.log('Browser checks: http://127.0.0.1:4317/__checks/'));
