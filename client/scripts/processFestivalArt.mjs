import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const clientRoot = path.resolve(__dirname, '..');
const outDir = path.join(clientRoot, 'public', 'images', 'festivals');

let sharp;
try {
  sharp = (await import('sharp')).default;
} catch {
  sharp = (await import(path.join(clientRoot, 'node_modules', 'sharp', 'dist', 'index.mjs'))).default;
}

fs.mkdirSync(outDir, { recursive: true });

/**
 * Clean HSV + green-excess chroma-keyer with soft anti-aliased edges and green despill.
 * Preserves 100% of red, gold, brown, white (horse & Santa's beard), and warm lantern highlights
 * while cleanly removing #00FF00 background inside wheel spokes, reins, and fluffy fur edges.
 */
async function chromaKeyToWebp(inputPath, outputName, maxWidth = 960, quality = 88) {
  const { data, info } = await sharp(inputPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  const out = Buffer.from(data);

  for (let i = 0; i < width * height; i++) {
    const idx = i * channels;
    const r = out[idx];
    const g = out[idx + 1];
    const b = out[idx + 2];

    // Calculate green dominance metric relative to max(r, b)
    const maxRB = Math.max(r, b);
    const greenExcess = g - maxRB;

    // Pure green background threshold with smooth feather band
    // Lower threshold keeps warm whites & golds intact; upper threshold removes pure green completely
    const lowThresh = 32;
    const highThresh = 92;

    if (g > 110 && greenExcess >= highThresh) {
      // Completely transparent background
      out[idx + 3] = 0;
    } else if (g > 85 && greenExcess > lowThresh) {
      // Soft feather edge + green spill suppression so no green halo remains
      const t = (greenExcess - lowThresh) / (highThresh - lowThresh);
      const alpha = Math.round((1 - t) * 255);
      out[idx + 3] = Math.min(out[idx + 3], alpha);
      // Despill: clamp green down toward average of red/blue
      const neutral = Math.min(g, Math.round(maxRB * 1.03));
      out[idx + 1] = neutral;
    } else if (greenExcess > 10 && g > 70) {
      // Subtle despill on anti-aliased inner rim (e.g. white horse mane / gold wheel rims)
      out[idx + 1] = Math.round(maxRB + (greenExcess - 10) * 0.2);
    }
  }

  // Trim transparent outer margins cleanly for accurate positioning & scaling
  const keyed = await sharp(out, {
    raw: { width, height, channels },
  })
    .trim({ threshold: 10 })
    .resize({ width: maxWidth, withoutEnlargement: true })
    .webp({ quality, alphaQuality: 92 })
    .toBuffer();

  const outPath = path.join(outDir, outputName);
  fs.writeFileSync(outPath, keyed);
  const meta = await sharp(keyed).metadata();
  console.log(`✓ Keyed ${outputName}: ${meta.width}x${meta.height}, ${(keyed.length / 1024).toFixed(1)} KB`);
}

const artifactDir = 'C:/Users/CKBS_DELL/.gemini/antigravity/brain/8dde261a-54ed-4159-882d-7406c3d1f681';

const jobs = [
  {
    src: path.join(artifactDir, 'royal_carriage_3d_chroma_1798613291098.jpg'),
    dst: 'royal-carriage.webp',
    maxWidth: 1100,
    quality: 88,
  },
  {
    src: path.join(artifactDir, 'santa_claus_waving_chromakey_1798613266127.jpg'),
    dst: 'santa-claus.webp',
    maxWidth: 520,
    quality: 88,
  },
  {
    src: path.join(artifactDir, 'crimson_gold_gift_box_1798613265605.jpg'),
    dst: 'gift-box-closed.webp',
    maxWidth: 520,
    quality: 88,
  },
];

// Optional open gift box if generated
const files = fs.readdirSync(artifactDir);
const openGiftFile = files.find((f) => f.includes('open') && f.includes('gift') && /\.(jpg|png|webp)$/i.test(f));
if (openGiftFile) {
  jobs.push({
    src: path.join(artifactDir, openGiftFile),
    dst: 'gift-box-open.webp',
    maxWidth: 620,
    quality: 88,
  });
}

for (const job of jobs) {
  if (fs.existsSync(job.src)) {
    await chromaKeyToWebp(job.src, job.dst, job.maxWidth, job.quality);
  }
}
