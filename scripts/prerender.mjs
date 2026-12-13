// Writes the server-rendered page into dist/index.html so the full copy is in the HTML
// for search engines, social previews and visitors without JavaScript. The app then hydrates.
import { readFileSync, rmSync, writeFileSync } from 'node:fs';

const dist = new URL('../dist/', import.meta.url);
const { render, siteConfig } = await import(new URL('../dist-ssr/entry-server.js', import.meta.url));
let html = readFileSync(new URL('index.html', dist), 'utf8');
html = html.replace('<!--app-html-->', render());
const canonical = siteConfig.canonicalUrl;
if (canonical) {
  const base = canonical.replace(/\/$/, '');
  html = html
    .replace('<!--canonical-->', `<link rel="canonical" href="${canonical}" />\n    <meta property="og:url" content="${canonical}" />`)
    .replace(/content="[^"]*og-image\.jpg"/g, `content="${base}/og-image.jpg?v=2"`);
} else {
  const basePath = (process.env.BASE_PATH || '/themoneygame/').replace(/\/?$/, '/');
  html = html
    .replace('<!--canonical-->', '')
    .replaceAll('content="/og-image.jpg"', `content="${basePath}og-image.jpg"`);
}
writeFileSync(new URL('index.html', dist), html);
rmSync(new URL('../dist-ssr/', import.meta.url), { recursive: true, force: true });
console.log('Prerendered dist/index.html', Math.round(html.length / 1024), 'KB');
