// Downloads the official Cultre Boat images into client/public. Run: npm run assets
// Safe to re-run: existing files are skipped unless you pass --force.
import { mkdir, writeFile, access } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ASSETS } from './assets.manifest.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', 'client', 'public');
const force = process.argv.includes('--force');
const exists = (p) => access(p).then(() => true, () => false);

let ok = 0, skipped = 0; const failed = [];
for (const a of ASSETS) {
  const out = join(ROOT, a.dest);
  if (!force && (await exists(out))) { skipped++; continue; }
  try {
    const res = await fetch(a.url, { headers: { 'User-Agent': 'cultre-boat-asset-fetch/1.0' } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await mkdir(dirname(out), { recursive: true });
    await writeFile(out, Buffer.from(await res.arrayBuffer()));
    ok++; console.log('  saved', a.dest);
  } catch (e) { failed.push(`${a.dest}  (${e.message})  ${a.url}`); }
}
console.log(`\nDownloaded ${ok}, skipped ${skipped}, failed ${failed.length}.`);
if (ok || force) { const { spawnSync } = await import('node:child_process'); spawnSync(process.execPath, [join(dirname(fileURLToPath(import.meta.url)), 'optimize-media.mjs'), '--only=public'], { stdio: 'inherit' }); }
if (failed.length) { console.log('\nFailed:\n' + failed.join('\n')); process.exitCode = 1; }
