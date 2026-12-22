// Serve the static build locally. Run npm start to rebuild before previewing.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..', 'dist');
const port = Number(process.argv[2]) || 8731;
const types = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.png': 'image/png',
    '.webp': 'image/webp',
    '.woff2': 'font/woff2',
    '.xml': 'application/xml; charset=utf-8',
    '.txt': 'text/plain; charset=utf-8'
};

if (!fs.existsSync(path.join(root, 'index.html'))) {
    console.error('Build the site first with npm run build.');
    process.exit(1);
}

http.createServer((request, response) => {
    let pathname;
    try {
        pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    } catch {
        response.writeHead(400).end('Bad request');
        return;
    }
    let file = path.resolve(root, '.' + pathname);
    if (file !== root && !file.startsWith(root + path.sep)) {
        response.writeHead(404).end('Not found');
        return;
    }
    if (fs.statSync(file, { throwIfNoEntry: false })?.isDirectory()) {
        if (!pathname.endsWith('/')) {
            response.writeHead(308, { Location: encodeURI(pathname) + '/' }).end();
            return;
        }
        file = path.join(file, 'index.html');
    }
    if (!fs.statSync(file, { throwIfNoEntry: false })?.isFile()) {
        response.writeHead(404).end('Not found');
        return;
    }

    response.writeHead(200, {
        'Content-Type': types[path.extname(file)] || 'application/octet-stream',
        'Cache-Control': 'no-store'
    });
    if (request.method === 'HEAD') response.end();
    else fs.createReadStream(file).pipe(response);
}).listen(port, '127.0.0.1', () => {
    console.log('SAFYRON preview at http://127.0.0.1:' + port + '/fr/');
});
