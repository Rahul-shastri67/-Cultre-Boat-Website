// Media optimiser. Run: npm run media:optimize
//
// 1) Drop original photos / videos (for example the ones from the Google Drive folder) into  media-source/
//    - images  -> client/public/media/<slug>.webp (max 1920px) + responsive variants (480 / 960 / 1440)
//    - videos  -> client/public/media/video/<slug>.mp4 (H.264, 720p, no audio) + .webm (VP9) + <slug>-poster.webp   (needs ffmpeg)
// 2) Existing images in client/public/media (e.g. the official ones from `npm run assets`) get responsive variants.
// 3) client/src/data/media-index.json is updated. The site reads it for srcset, intrinsic sizes and the home-page reel.
//
// Optional: media-source/captions.json  { "IMG_0412.JPG": { "alt": "Model in a navy coat on set", "caption": "Shoot day" } }
// Flags: --only=source | --only=public   --force   --no-webm   --public-dir=<dir>  --index=<file>  --source=<dir>
import { readdir, mkdir, readFile, writeFile, stat, unlink } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { basename, dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

let sharp;
try { sharp = (await import('sharp')).default; } catch { console.error('sharp is not installed. Run: npm install'); process.exit(1); }

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const arg = (k, d) => (process.argv.find((a) => a.startsWith(`--${k}=`)) || '').split('=')[1] || d;
const flag = (k) => process.argv.includes(`--${k}`);
const PUBLIC = arg('public-dir', join(ROOT, 'client', 'public'));
const INDEX = arg('index', join(ROOT, 'client', 'src', 'data', 'media-index.json'));
const SOURCE = arg('source', join(ROOT, 'media-source'));
const ONLY = arg('only', 'all');
const FORCE = flag('force');
const MEDIA = join(PUBLIC, 'media');
const VARIANTS = [480, 960, 1440];
const IS_VARIANT = new RegExp(`-(${VARIANTS.join('|')}|poster)\\.webp$`); // generated files, never treated as originals
const IMG = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.tif', '.tiff']);
const VID = new Set(['.mp4', '.mov', '.m4v', '.webm', '.mkv']);

const slug = (s) => s.toLowerCase().normalize('NFKD').replace(/[^\w\s-]/g, '').trim().replace(/[\s_]+/g, '-').replace(/-+/g, '-') || 'media';
const exists = (p) => existsSync(p);
const newer = async (a, b) => exists(b) && (await stat(b)).mtimeMs >= (await stat(a)).mtimeMs;
async function walk(dir) {
  if (!exists(dir)) return [];
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p))); else out.push(p);
  }
  return out;
}
const hasFfmpeg = spawnSync('ffmpeg', ['-version']).status === 0;

let captions = {};
if (exists(join(SOURCE, 'captions.json'))) { try { captions = JSON.parse(await readFile(join(SOURCE, 'captions.json'), 'utf8')); } catch { console.warn('captions.json is not valid JSON, ignoring it'); } }
const capFor = (file) => captions[basename(file)] || {};

let index = {};
if (exists(INDEX)) { try { index = JSON.parse(await readFile(INDEX, 'utf8')); } catch { index = {}; } }
const log = (...a) => console.log(...a);

async function makeVariants(srcFile, webPath, w) {
  const base = join(MEDIA, `${basename(webPath, extname(webPath))}`);
  const made = [];
  for (const v of VARIANTS) {
    if (v >= w) continue;
    const out = `${base}-${v}.webp`;
    if (FORCE || !(await newer(srcFile, out))) await sharp(srcFile).rotate().resize({ width: v }).webp({ quality: 78, effort: 5 }).toFile(out);
    made.push(v);
  }
  return made;
}

// ---------- 2) existing public images: add responsive variants ----------
async function processPublic() {
  if (!exists(MEDIA)) return;
  for (const e of await readdir(MEDIA, { withFileTypes: true })) {
    if (!e.isFile()) continue;
    const ext = extname(e.name).toLowerCase();
    if (!IMG.has(ext) || IS_VARIANT.test(e.name)) continue;
    const known = index[`/media/${e.name}`]; // keep alt/source metadata of previously ingested files
    const file = join(MEDIA, e.name);
    const meta = await sharp(file).metadata();
    const variants = await makeVariants(file, `/media/${e.name}`, meta.width);
    index[`/media/${e.name}`] = { ...known, kind: 'image', w: meta.width, h: meta.height, variants };
    log(`  image  /media/${e.name}  ${meta.width}x${meta.height}  variants: ${variants.join(', ') || 'none'}`);
  }
}

// ---------- 1) source folder: new originals ----------
async function processSource() {
  const files = await walk(SOURCE);
  if (!files.length) { log(`No files in ${SOURCE}. Put your photos/videos there, then run again.`); return; }
  await mkdir(join(MEDIA, 'video'), { recursive: true });
  for (const file of files) {
    if (['captions.json', 'README.md'].includes(basename(file))) continue;
    const ext = extname(file).toLowerCase(); const s = slug(basename(file, extname(file)));
    if (IMG.has(ext)) {
      const out = join(MEDIA, `${s}.webp`);
      const meta = await sharp(file).rotate().metadata();
      if (FORCE || !(await newer(file, out))) await sharp(file).rotate().resize({ width: 1920, withoutEnlargement: true }).webp({ quality: 80, effort: 5 }).toFile(out);
      const o = await sharp(out).metadata();
      const variants = await makeVariants(out, `/media/${s}.webp`, o.width);
      index[`/media/${s}.webp`] = { kind: 'image', w: o.width, h: o.height, variants, source: basename(file), alt: capFor(file).alt, caption: capFor(file).caption };
      log(`  image  ${basename(file)} -> /media/${s}.webp  ${o.width}x${o.height}`);
    } else if (VID.has(ext)) {
      if (!hasFfmpeg) { log(`  SKIP video ${basename(file)}: ffmpeg not found (install it from https://ffmpeg.org, then re-run)`); continue; }
      const mp4 = join(MEDIA, 'video', `${s}.mp4`); const webm = join(MEDIA, 'video', `${s}.webm`); const poster = join(MEDIA, 'video', `${s}-poster.webp`);
      const scale = "scale='if(gt(ih,720),-2,iw)':'min(720,ih)'";
      if (FORCE || !(await newer(file, mp4))) {
        const r = spawnSync('ffmpeg', ['-y', '-i', file, '-vf', scale, '-c:v', 'libx264', '-crf', '28', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-an', '-movflags', '+faststart', mp4], { stdio: 'ignore' });
        if (r.status !== 0) { log(`  FAIL video ${basename(file)}`); continue; }
      }
      if (!flag('no-webm') && (FORCE || !(await newer(file, webm)))) spawnSync('ffmpeg', ['-y', '-i', file, '-vf', scale, '-c:v', 'libvpx-vp9', '-crf', '38', '-b:v', '0', '-row-mt', '1', '-an', webm], { stdio: 'ignore' });
      const tmp = join(MEDIA, 'video', `${s}-poster.jpg`);
      spawnSync('ffmpeg', ['-y', '-ss', '1', '-i', mp4, '-frames:v', '1', '-q:v', '2', tmp], { stdio: 'ignore' });
      if (!exists(tmp)) spawnSync('ffmpeg', ['-y', '-i', mp4, '-frames:v', '1', '-q:v', '2', tmp], { stdio: 'ignore' });
      await sharp(tmp).resize({ width: 1280, withoutEnlargement: true }).webp({ quality: 78 }).toFile(poster);
      await unlink(tmp).catch(() => {});
      const pm = await sharp(poster).metadata();
      const size = (await stat(mp4)).size;
      index[`/media/video/${s}.mp4`] = { kind: 'video', src: `/media/video/${s}.mp4`, webm: exists(webm) ? `/media/video/${s}.webm` : undefined, poster: `/media/video/${s}-poster.webp`, w: pm.width, h: pm.height, source: basename(file), alt: capFor(file).alt };
      log(`  video  ${basename(file)} -> ${(size / 1048576).toFixed(1)} MB mp4${size > 20 * 1048576 ? '  (large: consider trimming the clip)' : ''}`);
    } else log(`  skip   ${basename(file)} (unsupported type)`);
  }
}

if (ONLY !== 'source') await processPublic();
if (ONLY !== 'public') await processSource();
// drop index entries whose files no longer exist
for (const k of Object.keys(index)) if (!exists(join(PUBLIC, k))) delete index[k];
await mkdir(dirname(INDEX), { recursive: true });
await writeFile(INDEX, JSON.stringify(Object.fromEntries(Object.entries(index).sort()), null, 2) + '\n');
log(`\nIndex written: ${Object.keys(index).length} entries.`);
