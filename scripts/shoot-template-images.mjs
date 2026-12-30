// Turns the pages written by make-template-images.py into WebP pictures.
//   PLAYWRIGHT=/path/to/playwright/index.js node scripts/shoot-template-images.mjs <html-folder> [out-folder]
import { readdirSync, mkdirSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import sharp from "sharp";

const { default: pw } = await import(process.env.PLAYWRIGHT ?? "playwright");
const [src, out = "public/template-images"] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const files = readdirSync(src).filter((f) => f.endsWith(".html"));
const sizes = {};
const browser = await pw.chromium.launch();
await Promise.all(
  [0, 1, 2, 3].map(async (w) => {
    const page = await browser.newPage({ viewport: { width: 1200, height: 675 } });
    for (const f of files.filter((_, i) => i % 4 === w)) {
      await page.goto("file://" + resolve(src, f));
      const box = await page.locator("body").boundingBox();
      const height = Math.min(675, Math.ceil(box.height));
      sizes[f.replace(".html", "")] = height;
      const png = await page.screenshot({ clip: { x: 0, y: 0, width: 1200, height } });
      const webp = await sharp(png).webp({ quality: 78, effort: 6 }).toBuffer();
      const to = join(out, f.replace(".html", ".webp"));
      if (!existsSync(to) || !readFileSync(to).equals(webp)) writeFileSync(to, webp);
    }
  }),
);
await browser.close();
// The page needs each picture's height before it loads.
const list = "lib/content/template-images.json";
const index = JSON.parse(readFileSync(list, "utf8"));
for (const byLocale of Object.values(index))
  for (const pictures of Object.values(byLocale))
    for (const p of pictures) p.height = sizes[p.src.split("/").pop().replace(".webp", "")];
writeFileSync(list, JSON.stringify(index, null, 2) + "\n");
console.log(files.length, "pictures in", out);
