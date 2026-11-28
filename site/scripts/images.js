// Writes WebP copies of the app screenshots at 800 and 1600 px into public/img.
// Run after replacing a screenshot: node scripts/images.js
import sharp from "sharp";
import { mkdirSync } from "node:fs";

mkdirSync("public/img", { recursive: true });
for (const name of ["screenshot", "tone3000-phone", "screenshot-phone", "tone3000"]) {
  for (const scheme of ["light", "dark"]) {
    for (const width of [800, 1600]) {
      const out = `public/img/${name}-${scheme}-${width}.webp`;
      const info = await sharp(`public/${name}-${scheme}.png`).resize({ width, withoutEnlargement: true }).webp({ quality: 82 }).toFile(out);
      console.log(out, Math.round(info.size / 1024) + " KB");
    }
  }
}
