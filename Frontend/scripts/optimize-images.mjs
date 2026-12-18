/**
 * Generates responsive, compressed variants of every photo in /images-src.
 *
 *   npm run images
 *
 * For each source JPEG it writes, into /public/images:
 *   <name>-<width>.avif   one per width in the image's ladder (primary format)
 *   <name>-<width>.webp   same widths (for browsers without AVIF)
 *   <name>-<width>.jpg    a single fallback for browsers with neither
 * and records the intrinsic size and widths in src/data/imageManifest.json,
 * which src/data/images.ts turns into srcset strings.
 *
 * The originals stay in /images-src (not deployed). Re-run after adding or
 * replacing a photo there.
 */
import { mkdir, readdir, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(root, 'images-src');
const OUT = path.join(root, 'public', 'images');
const MANIFEST = path.join(root, 'src', 'data', 'imageManifest.json');

/**
 * Width ladders by how the photo is displayed. Widths above the source width
 * are dropped (the source width itself is used as the top step instead).
 *
 * `overlay` marks photos that always sit under a dark tint/gradient (hero and
 * section backgrounds): compression artefacts are invisible there, so they use a
 * lower AVIF/WebP quality. Everything else uses the higher setting so fine
 * texture (soil, foliage) stays crisp.
 */
const ladders = [
  { test: /^hero-/, widths: [640, 960, 1280, 1600, 2000], overlay: true }, // full-bleed hero (LCP)
  { test: /^(category-bg|newsletter|footer|contact|about-plant-shop)/, widths: [480, 800, 1200, 1600, 2000], overlay: true }, // tinted section backgrounds
  { test: /^promo/, widths: [480, 800, 1200, 1600, 2000] }, // promo banner photo (lightly tinted) + shop header
  { test: /^product-/, widths: [160, 320, 480, 640, 800] }, // cards (~240px) and cart thumbnails (80px)
  { test: /^blog-/, widths: [400, 600, 800] },
  { test: /^customer-/, widths: [200, 340, 500] },
  { test: /^category-(indoor|garden)/, widths: [400, 560, 700] },
  { test: /./, widths: [400, 600, 900] }, // content photos (why-, about-seedlings, care-)
];

const AVIF = { quality: 58, effort: 5 };
const AVIF_OVERLAY = { quality: 50, effort: 5 };
const WEBP = { quality: 78, effort: 5 };
const WEBP_OVERLAY = { quality: 72, effort: 5 };
const JPEG = { quality: 76, mozjpeg: true, progressive: true };
const FALLBACK_MAX = 1280;

function settingsFor(name, sourceWidth) {
  const { widths: ladder, overlay = false } = ladders.find((l) => l.test.test(name));
  const widths = ladder.filter((w) => w < sourceWidth);
  if (ladder.some((w) => w >= sourceWidth)) widths.push(sourceWidth);
  return { widths, avif: overlay ? AVIF_OVERLAY : AVIF, webp: overlay ? WEBP_OVERLAY : WEBP };
}

async function main() {
  await mkdir(OUT, { recursive: true });
  // Remove previously generated variants so renamed/removed photos do not linger.
  for (const f of await readdir(OUT)) {
    if (/-\d+\.(avif|webp|jpg)$/.test(f)) await rm(path.join(OUT, f));
  }

  const files = (await readdir(SRC)).filter((f) => /\.(jpe?g|png)$/i.test(f)).sort();
  const manifest = {};
  let before = 0;
  let after = 0;

  for (const file of files) {
    const name = file.replace(/\.[^.]+$/, '');
    const input = sharp(path.join(SRC, file)).rotate();
    const { width, height } = await input.metadata();
    const { size } = await stat(path.join(SRC, file));
    const { widths, avif: avifOptions, webp: webpOptions } = settingsFor(name, width);
    const fallback = [...widths].reverse().find((w) => w <= FALLBACK_MAX) ?? widths[0];

    for (const w of widths) {
      const resized = input.clone().resize({ width: w, withoutEnlargement: true });
      const avif = await resized.clone().avif(avifOptions).toFile(path.join(OUT, `${name}-${w}.avif`));
      await resized.clone().webp(webpOptions).toFile(path.join(OUT, `${name}-${w}.webp`));
      // JPEG has no alpha: flatten transparent sources (cut-out PNGs) onto the page's white
      // instead of sharp's default black. A no-op for opaque photos.
      if (w === fallback)
        await resized.clone().flatten({ background: '#ffffff' }).jpeg(JPEG).toFile(path.join(OUT, `${name}-${w}.jpg`));
      if (w === widths[widths.length - 1]) after += avif.size;
    }
    before += size;
    manifest[name] = { width, height, widths, fallback };
    console.log(`${name.padEnd(28)} ${width}x${height}  ->  ${widths.join(', ')}`);
  }

  await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');
  console.log(
    `\n${files.length} images. Largest AVIF variants total ${(after / 1024).toFixed(0)} KB vs ${(before / 1024).toFixed(0)} KB of source JPEG.`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
