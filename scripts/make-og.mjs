// Generates public/og.png (1200x630), the image shown when a link to the site is shared.
// Run: node scripts/make-og.mjs   (re-run after changing the name or tagline)
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

const name = 'bishesh thapa';
const tagline = 'full-stack engineer — .NET, Vue, TypeScript';
const url = 'bishesh-thapa.com.np';

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#0b0b0e"/>
  <rect x="40" y="40" width="1120" height="550" rx="20" fill="none" stroke="#2a2a31" stroke-width="2"/>
  <rect x="96" y="104" width="56" height="56" rx="12" fill="#f5f5f5"/>
  <text x="124" y="146" text-anchor="middle" font-family="Cascadia Mono, Consolas, monospace" font-size="34" font-weight="700" fill="#111">B</text>
  <text x="176" y="143" font-family="Cascadia Mono, Consolas, monospace" font-size="28" fill="#8d8d96">~/bishesh</text>
  <text x="96" y="330" font-family="Cascadia Mono, Consolas, monospace" font-size="84" font-weight="700" fill="#ececee">${name}</text>
  <text x="96" y="400" font-family="Cascadia Mono, Consolas, monospace" font-size="34" fill="#a0a0aa">${tagline}</text>
  <rect x="96" y="470" width="80" height="4" rx="2" fill="#6b9cff"/>
  <text x="96" y="530" font-family="Cascadia Mono, Consolas, monospace" font-size="28" fill="#6b9cff">${url}</text>
</svg>`;

const out = fileURLToPath(new URL('../public/og.png', import.meta.url));
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);
console.log('wrote', out);
