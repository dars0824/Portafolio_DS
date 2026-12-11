// Convierte los videos del inicio (shared/videos) en versiones livianas para la web.
// Uso: npm run videos
//
// Por cada video genera en public/videos/:
//   <nombre>.mp4         H.264, sin audio, +faststart
//   <nombre>.webm        VP9, sin audio
//   <nombre>-poster.jpg  primer cuadro (póster mientras carga)
//   <nombre>-final.jpg   cuadro final (lo que se ve con reduced-motion o ahorro de datos)
// Cada video debe quedar por debajo de 3 MB: si se pasa, se rehace con más compresión.
// shared/videos/descartados no se toca.
import { spawnSync } from 'node:child_process';
import { mkdir, stat } from 'node:fs/promises';
import path from 'node:path';
import ffmpeg from 'ffmpeg-static';

const root = path.resolve(import.meta.dirname, '..');
const LIMIT = 3 * 1024 * 1024;
const JOBS = [
  { name: 'hero-red', src: 'hero-red.mp4', finalAt: 11.5 },
  { name: 'hero-red-movil', src: 'hero-red-movil.mp4', finalAt: 11.5 }
];

const run = (args) => {
  const r = spawnSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-y', ...args], { stdio: 'inherit' });
  if (r.status !== 0) throw new Error(`ffmpeg falló: ${args.join(' ')}`);
};

const size = async (file) => (await stat(file)).size;
const mb = (bytes) => (bytes / 1048576).toFixed(2);

async function encodeUnderLimit(label, encode, crfs) {
  for (const crf of crfs) {
    const file = encode(crf);
    const bytes = await size(file);
    if (bytes <= LIMIT) return { file, bytes, crf };
    console.log(`  ${label}: ${mb(bytes)} MB con crf ${crf}, se reintenta`);
  }
  throw new Error(`${label}: no bajó de 3 MB`);
}

const outDir = path.join(root, 'public', 'videos');
await mkdir(outDir, { recursive: true });

const report = [];
for (const job of JOBS) {
  const input = path.join(root, 'shared', 'videos', job.src);
  const base = path.join(outDir, job.name);

  const mp4 = await encodeUnderLimit(`${job.name}.mp4`, (crf) => {
    run([
      '-i', input, '-an',
      '-c:v', 'libx264', '-preset', 'slow', '-profile:v', 'high', '-pix_fmt', 'yuv420p',
      '-crf', String(crf), '-maxrate', '2M', '-bufsize', '4M',
      '-movflags', '+faststart', `${base}.mp4`
    ]);
    return `${base}.mp4`;
  }, [26, 28, 30, 32]);

  const webm = await encodeUnderLimit(`${job.name}.webm`, (crf) => {
    run([
      '-i', input, '-an',
      '-c:v', 'libvpx-vp9', '-crf', String(crf), '-b:v', '1800k',
      '-row-mt', '1', '-deadline', 'good', '-cpu-used', '2', '-pix_fmt', 'yuv420p',
      `${base}.webm`
    ]);
    return `${base}.webm`;
  }, [36, 40, 44]);

  run(['-i', input, '-vf', 'select=eq(n\\,0)', '-frames:v', '1', '-q:v', '5', `${base}-poster.jpg`]);
  run(['-ss', String(job.finalAt), '-i', input, '-frames:v', '1', '-q:v', '4', `${base}-final.jpg`]);

  report.push({
    nombre: job.name,
    'mp4 MB': mb(mp4.bytes),
    'mp4 crf': mp4.crf,
    'webm MB': mb(webm.bytes),
    'webm crf': webm.crf,
    'póster KB': ((await size(`${base}-poster.jpg`)) / 1024).toFixed(0),
    'final KB': ((await size(`${base}-final.jpg`)) / 1024).toFixed(0)
  });
}

console.table(report);
