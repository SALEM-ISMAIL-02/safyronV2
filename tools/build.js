import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { routes } from '../site/content.js';
import { services } from '../site/services.js';
import { document, escape, href } from '../site/render.js';

const project = fileURLToPath(new URL('../', import.meta.url));
const dist = join(project, 'dist');
const origin = process.env.SAFYRON_SITE_ORIGIN ? new URL(process.env.SAFYRON_SITE_ORIGIN).origin : '';
const basePath = (process.env.SAFYRON_BASE_PATH || '').replace(/\/+$/, '');
if (basePath && (!/^(\/[a-z\d._-]+)+$/i.test(basePath) || basePath.split('/').some((part) => part === '.' || part === '..'))) throw new Error('Invalid SAFYRON_BASE_PATH');
const config = {
    basePath,
    origin,
    form: process.env.SAFYRON_FORM_ENDPOINT || '',
    booking: process.env.SAFYRON_BOOKING_URL || '',
    email: process.env.SAFYRON_EMAIL || '',
    phone: process.env.SAFYRON_PHONE || '',
    linkedin: process.env.SAFYRON_LINKEDIN_URL || '',
    address: process.env.SAFYRON_ADDRESS || ''
};
for (const key of ['origin', 'form', 'booking', 'linkedin']) {
    if (config[key] && new URL(config[key]).protocol !== 'https:') throw new Error(key + ' must use HTTPS');
}
const defaultLanguage = process.env.SAFYRON_DEFAULT_LANGUAGE || 'fr';
if (!['fr', 'en'].includes(defaultLanguage)) throw new Error('SAFYRON_DEFAULT_LANGUAGE must be fr or en');

const indexable = [];
const pageKeys = [...Object.keys(routes), ...services.map(({ id }) => id)];
for (const lang of ['fr', 'en']) {
    for (const key of pageKeys) {
        const pagePath = href(key, lang);
        const html = document(key, lang, config);
        if (/\[\s*à (compléter|valider|confirmer)|ashraf|ashref\.ammar|Discovery meeting/i.test(html)) {
            throw new Error('Unapproved text in ' + pagePath);
        }
        if (!html.includes('content="noindex, follow"')) indexable.push(pagePath);
        await write(join(pagePath, 'index.html'), html);
    }
}
await write('index.html', `<!doctype html><html lang="${defaultLanguage}"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><meta http-equiv="refresh" content="0; url=${basePath}/${defaultLanguage}/">
<title>SAFYRON ENGINEERING</title><p><a href="${basePath}/fr/">Français</a> · <a href="${basePath}/en/">English</a></p></html>`);

await cp(join(project, 'site', 'assets'), join(dist, 'assets'), { recursive: true });
await Promise.all([
    ...['styles.css', 'theme.js', 'script.js', 'scene3d.js', 'desert.js'].map((name) => cp(join(project, name), join(dist, name))),
    copyFromDependencies('three/build/three.module.js', 'vendor/three/build/three.module.js'),
    copyFromDependencies('three/LICENSE', 'vendor/three/LICENSE'),
    ...['postprocessing', 'shaders', 'environments'].map((folder) =>
        copyFromDependencies('three/examples/jsm/' + folder, 'vendor/three/examples/jsm/' + folder)),
    ...['oxanium', 'manrope'].flatMap((font) => [
        copyFromDependencies('@fontsource-variable/' + font + '/files/' + font + '-latin-wght-normal.woff2', 'assets/' + font + '.woff2'),
        copyFromDependencies('@fontsource-variable/' + font + '/LICENSE', 'assets/' + font + '-LICENSE')
    ])
]);

const robots = origin ? 'User-agent: *\nAllow: /\nSitemap: ' + origin + basePath + '/sitemap.xml\n' : 'User-agent: *\nDisallow: /\n';
await write('robots.txt', robots);
if (origin) {
    await write('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
        indexable.map((path) => '<url><loc>' + escape(origin + basePath + path) + '</loc></url>').join('') + '</urlset>\n');
} else {
    // Keep a prior production build from leaking its URLs into a local preview.
    await rm(join(dist, 'sitemap.xml'), { force: true });
}
console.log('Built ' + pageKeys.length * 2 + ' localised pages in dist/.');

async function write(path, content) {
    const target = join(dist, path);
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, content, 'utf8');
}

async function copyFromDependencies(source, target) {
    const destination = join(dist, target);
    await mkdir(dirname(destination), { recursive: true });
    await cp(join(project, 'node_modules', source), destination, { recursive: true });
}
