// Convierte los videos de shared/videos en secuencias de cuadros que avanzan con el scroll.
// Uso: npm run frames            (todas)
//      npm run frames -- gpon    (solo las que empiezan con "gpon")
// Variables opcionales: FPS=24 QUALITY=82
//
// Por cada secuencia genera en public/sequences/<nombre>/:
//   0001.webp … NNNN.webp            cuadros a resolución nativa (no se agrandan)
//   poster-first.webp / poster-last.webp
//   manifest.json                    { frames, fps, quality, width, height, bytes }
// y actualiza src/app/shared/sequences.generated.ts (lo que leen los componentes).
// Si una secuencia pasa de 12 MB se rehace a 18 fps y luego a calidad 72 y 64.
// shared/videos/descartados no se toca.
import { spawnSync } from 'node:child_process';
import { mkdir, readdir, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import ffmpeg from 'ffmpeg-static';

const root = path.resolve(import.meta.dirname, '..');
const LIMIT = 12 * 1024 * 1024;
const JOBS = [
  { name: 'hero', src: 'hero-red.mp4' },
  { name: 'hero-movil', src: 'hero-red-movil.mp4' },
  { name: 'ciberseguridad', src: 'ciberseguridad.mp4' },
  { name: 'ciberseguridad-movil', src: 'ciberseguridad-movil.mp4' },
  { name: 'gpon', src: 'gpon-olt.mp4' },
  { name: 'gpon-movil', src: 'gpon-olt-movil.mp4' }
];

const only = process.argv.slice(2);
const run = (args) => {
  const r = spawnSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-y', ...args], { stdio: 'inherit' });
  if (r.status !== 0) throw new Error(`ffmpeg falló: ${args.join(' ')}`);
};

async function webpBytes(dir) {
  let total = 0;
  for (const f of await readdir(dir)) if (f.endsWith('.webp')) total += (await stat(path.join(dir, f))).size;
  return total;
}

async function extract(input, out, fps, quality) {
  for (const f of await readdir(out)) if (f.endsWith('.webp')) await rm(path.join(out, f));
  run([
    '-i', input, '-vf', `fps=${fps}`,
    '-c:v', 'libwebp', '-quality', String(quality), '-compression_level', '6', '-preset', 'picture',
    path.join(out, '%04d.webp')
  ]);
  const frames = (await readdir(out)).filter((f) => f.endsWith('.webp')).length;
  return { frames, bytes: await webpBytes(out) };
}

const report = [];
for (const job of JOBS) {
  if (only.length && !only.some((o) => job.name.startsWith(o))) continue;
  const input = path.join(root, 'shared', 'videos', job.src);
  const out = path.join(root, 'public', 'sequences', job.name);
  await mkdir(out, { recursive: true });

  let fps = Number(process.env.FPS ?? 24);
  let quality = Number(process.env.QUALITY ?? 82);
  let res = await extract(input, out, fps, quality);
  if (res.bytes > LIMIT && fps > 18) {
    fps = 18;
    res = await extract(input, out, fps, quality);
  }
  for (const q of [72, 64]) {
    if (res.bytes <= LIMIT || quality <= q) continue;
    quality = q;
    res = await extract(input, out, fps, quality);
  }

  run(['-i', input, '-vf', 'select=eq(n\\,0)', '-frames:v', '1', '-c:v', 'libwebp', '-quality', '80', path.join(out, 'poster-first.webp')]);
  run(['-sseof', '-0.1', '-i', input, '-update', '1', '-frames:v', '1', '-c:v', 'libwebp', '-quality', '80', path.join(out, 'poster-last.webp')]);

  const probe = spawnSync(ffmpeg, ['-hide_banner', '-i', input], { encoding: 'utf8' }).stderr;
  const [, width, height] = probe.match(/, (\d{3,4})x(\d{3,4})/) ?? [];
  const manifest = { frames: res.frames, fps, quality, width: Number(width), height: Number(height), bytes: res.bytes };
  await writeFile(path.join(out, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
  report.push({ name: job.name, ...manifest });
}

// Resumen para los componentes: se lee de todos los manifest.json que existan.
const summary = {};
for (const job of JOBS) {
  const dir = path.join(root, 'public', 'sequences', job.name);
  const manifest = await import(`file://${path.join(dir, 'manifest.json').replace(/\\/g, '/')}`, {
    with: { type: 'json' }
  }).catch(() => null);
  if (!manifest) continue;
  const m = manifest.default;
  summary[job.name] = {
    path: `/sequences/${job.name}`,
    frames: m.frames,
    width: m.width,
    height: m.height,
    posterFirst: `/sequences/${job.name}/poster-first.webp`,
    posterLast: `/sequences/${job.name}/poster-last.webp`
  };
}

const ts = `// Archivo generado por scripts/video-to-frames.mjs (npm run frames). No editar a mano.
import type { SequenceSource } from './sequence-source';

export const SEQUENCES = ${JSON.stringify(summary, null, 2).replace(/"([a-zA-Z]+)":/g, '$1:').replace(/"/g, "'")} as const satisfies Record<string, SequenceSource>;
`;
await writeFile(path.join(root, 'src', 'app', 'shared', 'sequences.generated.ts'), ts);

console.table(
  report.map(({ name, frames, fps, quality, width, height, bytes }) => ({
    name,
    frames,
    fps,
    quality,
    size: `${width}x${height}`,
    MB: (bytes / 1048576).toFixed(2)
  }))
);
