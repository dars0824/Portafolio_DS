// Convierte los videos de shared/videos en secuencias de cuadros para el scroll.
// Uso: npm run frames            (todas)
//      npm run frames -- anatomia (solo una)
// Variables opcionales: FPS=24 QUALITY=82
//
// Por cada secuencia genera en public/sequences/<nombre>/:
//   0001.webp … NNNN.webp   cuadros a resolución nativa (no se agrandan)
//   fallback.mp4            respaldo con todos los cuadros como clave (-g 1 -crf 20 -an)
//   poster-first.jpg / poster-last.jpg
//   manifest.json           { frames, fps, width, height, bytes }
// y actualiza content/sequences.json (lo que leen los componentes).
// Si una secuencia pasa de 12 MB se rehace automáticamente a 18 fps y luego a calidad 72.
import { spawnSync } from "node:child_process";
import { mkdir, readFile, readdir, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import ffmpeg from "ffmpeg-static";

const root = path.resolve(import.meta.dirname, "..");
const LIMIT = 12 * 1024 * 1024;
const JOBS = [
  { name: "anatomia", src: "anatomia-dental.mp4" },
  { name: "anatomia-movil", src: "anatomia-dental-movil.mp4" },
  { name: "escaneo", src: "escaneo-intraoral.mp4" },
  { name: "escaneo-movil", src: "escaneo-intraoral-movil.mp4" },
];

const only = process.argv.slice(2);
const run = (args) => {
  const r = spawnSync(ffmpeg, ["-hide_banner", "-loglevel", "error", "-y", ...args], { stdio: "inherit" });
  if (r.status !== 0) throw new Error(`ffmpeg falló: ${args.join(" ")}`);
};

async function dirBytes(dir, filter) {
  let total = 0;
  for (const f of await readdir(dir)) if (filter(f)) total += (await stat(path.join(dir, f))).size;
  return total;
}

async function extract(input, out, fps, quality) {
  for (const f of await readdir(out)) if (f.endsWith(".webp")) await rm(path.join(out, f));
  run(["-i", input, "-vf", `fps=${fps}`, "-c:v", "libwebp", "-quality", String(quality), "-compression_level", "6", "-preset", "picture", path.join(out, "%04d.webp")]);
  const frames = (await readdir(out)).filter((f) => f.endsWith(".webp")).length;
  const bytes = await dirBytes(out, (f) => f.endsWith(".webp"));
  return { frames, bytes };
}

const report = [];
for (const job of JOBS) {
  if (only.length && !only.some((o) => job.name === o || job.name.startsWith(o))) continue;
  const input = path.join(root, "shared", "videos", job.src);
  const out = path.join(root, "public", "sequences", job.name);
  await mkdir(out, { recursive: true });

  let fps = Number(process.env.FPS ?? 24);
  let quality = Number(process.env.QUALITY ?? 82);
  let res = await extract(input, out, fps, quality);
  if (res.bytes > LIMIT && fps > 18) {
    fps = 18;
    res = await extract(input, out, fps, quality);
  }
  if (res.bytes > LIMIT && quality > 72) {
    quality = 72;
    res = await extract(input, out, fps, quality);
  }

  // Respaldo MP4: cada cuadro es clave → buscar con currentTime es inmediato
  run(["-i", input, "-c:v", "libx264", "-g", "1", "-crf", "20", "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-an", path.join(out, "fallback.mp4")]);
  // Pósteres: primer y último cuadro
  run(["-i", input, "-vf", "select=eq(n\\,0)", "-frames:v", "1", "-q:v", "3", path.join(out, "poster-first.jpg")]);
  run(["-sseof", "-0.1", "-i", input, "-update", "1", "-frames:v", "1", "-q:v", "3", path.join(out, "poster-last.jpg")]);

  const probe = spawnSync(ffmpeg, ["-hide_banner", "-i", input], { encoding: "utf8" }).stderr;
  const [, width, height] = probe.match(/, (\d{3,4})x(\d{3,4})/) ?? [];
  const mp4 = (await stat(path.join(out, "fallback.mp4"))).size;
  const manifest = { frames: res.frames, fps, quality, width: Number(width), height: Number(height), bytes: res.bytes };
  await writeFile(path.join(out, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
  report.push({ name: job.name, ...manifest, mb: (res.bytes / 1048576).toFixed(2), mp4Mb: (mp4 / 1048576).toFixed(2) });
}

// Resumen para los componentes (ruta pública, cantidad de cuadros, tamaño, pósteres)
const summaryPath = path.join(root, "content", "sequences.json");
const summary = JSON.parse(await readFile(summaryPath, "utf8").catch(() => "{}"));
for (const r of report) {
  summary[r.name] = {
    path: `/sequences/${r.name}`,
    frames: r.frames,
    fps: r.fps,
    width: r.width,
    height: r.height,
    posterFirst: `/sequences/${r.name}/poster-first.jpg`,
    posterLast: `/sequences/${r.name}/poster-last.jpg`,
    fallback: `/sequences/${r.name}/fallback.mp4`,
  };
}
await writeFile(summaryPath, JSON.stringify(summary, null, 2) + "\n");

console.table(report.map(({ name, frames, fps, quality, width, height, mb, mp4Mb }) => ({ name, frames, fps, quality, size: `${width}x${height}`, "webp MB": mb, "mp4 MB": mp4Mb })));
