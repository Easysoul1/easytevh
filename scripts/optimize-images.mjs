import sharp from "sharp";
import { readdirSync, statSync, mkdirSync, existsSync } from "fs";
import { join, extname, parse } from "path";

const ASSETS_DIR = "public/assets";
const QUALITY = 80;
const MAX_DIMENSION = 1920;

const extensions = [".jpg", ".jpeg", ".png"];
const skipped = new Set();

function walk(dir) {
  const results = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(full));
    } else {
      results.push(full);
    }
  }
  return results;
}

async function main() {
  const files = walk(ASSETS_DIR).filter((f) => {
    const ext = extname(f).toLowerCase();
    return extensions.includes(ext);
  });

  console.log(`Found ${files.length} images to convert.\n`);

  for (const file of files) {
    const { dir, name } = parse(file);
    const outPath = join(dir, `${name}.webp`);

    if (existsSync(outPath)) {
      skipped.add(file);
      continue;
    }

    const metadata = await sharp(file).metadata();
    let resize = null;
    if (metadata.width > MAX_DIMENSION || metadata.height > MAX_DIMENSION) {
      resize = { width: Math.min(metadata.width, MAX_DIMENSION), withoutEnlargement: true };
    }

    let pipeline = sharp(file);
    if (resize) pipeline = pipeline.resize(resize.width);
    pipeline = pipeline.webp({ quality: QUALITY });

    await pipeline.toFile(outPath);

    const before = statSync(file).size;
    const after = statSync(outPath).size;
    const saved = ((1 - after / before) * 100).toFixed(1);
    const resizeInfo = resize ? ` (resized ${metadata.width}→${resize.width})` : "";
    console.log(`  ${name}${extname(file)}  ${(before / 1024).toFixed(0)}KB → ${(after / 1024).toFixed(0)}KB  (-${saved}%)${resizeInfo}`);
  }

  if (skipped.size > 0) {
    console.log(`\nSkipped ${skipped.size} already-converted files.`);
  }
  console.log("\nDone.");
}

main().catch(console.error);
