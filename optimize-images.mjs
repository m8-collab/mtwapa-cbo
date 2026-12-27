// Shrinks big photos so the site loads fast (PageSpeed). Run from the project folder:
//   npm install --save-dev sharp
//   node optimize-images.mjs
// Originals are copied to image-originals/ first (that folder is added to .gitignore).
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const dir = "public/images";
const backup = "image-originals";
const LIMIT = 300 * 1024; // only touch files over 300 KB
fs.mkdirSync(backup, { recursive: true });

let before = 0, after = 0;
for (const name of fs.readdirSync(dir)) {
  const file = path.join(dir, name);
  if (!/\.(jpe?g|png)$/i.test(name) || fs.statSync(file).size <= LIMIT) continue;
  const input = fs.readFileSync(file);
  const img = sharp(input).rotate().resize({ width: 1600, withoutEnlargement: true });
  const out = /\.png$/i.test(name) ? await img.png({ compressionLevel: 9 }).toBuffer() : await img.jpeg({ quality: 78, mozjpeg: true }).toBuffer();
  if (out.length >= input.length) continue;
  fs.writeFileSync(path.join(backup, name), input);
  fs.writeFileSync(file, out);
  before += input.length; after += out.length;
  console.log(`${name}: ${(input.length / 1048576).toFixed(1)} MB -> ${(out.length / 1048576).toFixed(2)} MB`);
}
const gi = fs.existsSync(".gitignore") ? fs.readFileSync(".gitignore", "utf8") : "";
if (!gi.includes(backup)) fs.appendFileSync(".gitignore", (gi.endsWith("\n") || !gi ? "" : "\n") + backup + "/\n");
console.log(`Done. ${(before / 1048576).toFixed(1)} MB -> ${(after / 1048576).toFixed(1)} MB`);
