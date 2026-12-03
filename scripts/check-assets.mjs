// Verifies every local image referenced by the manifest exists. Run: npm run check
import { access } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ASSETS } from './assets.manifest.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', 'client', 'public');
const BRAND = ['brand/logo-wordmark.webp', 'brand/logo-lockup.webp', 'brand/anchor.png', 'brand/bubbles.png', 'brand/lighthouse.png'];
const missing = [];
for (const b of BRAND) { try { await access(join(ROOT, b)); } catch { missing.push(b); } }
for (const a of ASSETS) { try { await access(join(ROOT, a.dest)); } catch { missing.push(a.dest); } }
console.log(missing.length ? `Missing ${missing.length}/${ASSETS.length + BRAND.length}:\n  ${missing.join('\n  ')}\nRun: npm run assets` : `All ${ASSETS.length + BRAND.length} assets present.`);
process.exitCode = missing.length ? 1 : 0;
