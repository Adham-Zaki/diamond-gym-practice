import { createHash } from "node:crypto";
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { basename, extname, join, relative, resolve, sep } from "node:path";
import sharp from "sharp";

/**
 * Image pipeline (ADR-0006, ADR-0007).
 * Reads master photos from assets/photos/<collection>/<id>.(jpg|jpeg|png), writes content-hashed
 * AVIF + WebP variants to public/images/p/, and a manifest to src/generated/image-manifest.json.
 * - Orients from EXIF, then strips ALL metadata (GPS, device, timestamps never ship).
 * - Never upscales. Unchanged masters are skipped (hash in the filename).
 * - Mobile art direction uses focal points + CSS crops, so no separate crop files are generated.
 * Usage: node scripts/build-images.mjs [--strict]   (strict: warnings fail the run)
 */
const ROOT = process.cwd();
const SRC_DIR = resolve(ROOT, "assets", "photos");
const OUT_DIR = resolve(ROOT, "public", "images", "p");
const MANIFEST_PATH = resolve(ROOT, "src", "generated", "image-manifest.json");
const STRICT = process.argv.includes("--strict");

const PROFILES = {
  hero: [640, 960, 1280, 1920, 2560],
  standard: [480, 720, 1080, 1440, 1920],
};
const AVIF = { quality: 50, effort: 4 };
const WEBP = { quality: 78 };
const ID_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const EXTENSIONS = new Set([".jpg", ".jpeg", ".png"]);

const warnings = [];
const errors = [];

function walk(dir) {
  if (!existsSync(dir)) return [];
  const files = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walk(full));
    else files.push(full);
  }
  return files;
}

function hashOf(bytes, profile) {
  return createHash("sha1")
    .update(bytes)
    .update(JSON.stringify({ profile: PROFILES[profile], AVIF, WEBP, v: 1 }))
    .digest("hex")
    .slice(0, 8);
}

async function main() {
  mkdirSync(OUT_DIR, { recursive: true });
  mkdirSync(resolve(ROOT, "src", "generated"), { recursive: true });

  const masters = walk(SRC_DIR).filter((f) => EXTENSIONS.has(extname(f).toLowerCase()));
  const photos = {};
  const keep = new Set();

  for (const file of masters.sort()) {
    const rel = relative(SRC_DIR, file).split(sep);
    const collection = rel.length > 1 ? rel[0] : "uncategorized";
    const id = basename(file, extname(file));

    if (!ID_RE.test(id)) {
      errors.push(
        `${relative(ROOT, file)}: file name must be kebab-case (a-z, 0-9, hyphens), e.g. "free-weights-01".`,
      );
      continue;
    }
    if (!ID_RE.test(collection)) {
      errors.push(`${relative(ROOT, file)}: folder "${collection}" must be kebab-case.`);
      continue;
    }
    if (photos[id]) {
      errors.push(
        `${relative(ROOT, file)}: duplicate photo id "${id}" (already used by another file).`,
      );
      continue;
    }

    const bytes = readFileSync(file);
    const sizeMb = statSync(file).size / 1024 / 1024;
    if (sizeMb > 6)
      warnings.push(
        `${id}: master is ${sizeMb.toFixed(1)} MB; consider exporting at ~3200px long edge.`,
      );

    const profile = collection === "hero" ? "hero" : "standard";
    const hash = hashOf(bytes, profile);

    const base = sharp(bytes, { failOn: "none" }).rotate();
    const meta = await base.clone().toBuffer({ resolveWithObject: true });
    const width = meta.info.width;
    const height = meta.info.height;
    if (Math.max(width, height) < 1200)
      warnings.push(
        `${id}: only ${width}x${height}px; photos under 1200px long edge may look soft.`,
      );

    let widths = PROFILES[profile].filter((w) => w <= width);
    if (
      widths.length === 0 ||
      widths[widths.length - 1] < Math.min(width, PROFILES[profile][PROFILES[profile].length - 1])
    ) {
      // include the master's own width when it sits between ladder steps
      if (!widths.includes(width) && width <= PROFILES[profile][PROFILES[profile].length - 1])
        widths.push(width);
    }
    widths = [...new Set(widths)].sort((a, b) => a - b);

    for (const w of widths) {
      for (const ext of ["avif", "webp"]) {
        const name = `${id}-${w}w-${hash}.${ext}`;
        keep.add(name);
        const target = join(OUT_DIR, name);
        if (existsSync(target)) continue;
        const pipeline = sharp(meta.data).resize({ width: w, withoutEnlargement: true });
        await (ext === "avif" ? pipeline.avif(AVIF) : pipeline.webp(WEBP)).toFile(target);
      }
    }

    const blurBuf = await sharp(meta.data).resize(24).blur(1).webp({ quality: 40 }).toBuffer();
    const { dominant } = await sharp(meta.data).resize(64).stats();
    const color =
      "#" +
      [dominant.r, dominant.g, dominant.b].map((c) => c.toString(16).padStart(2, "0")).join("");

    photos[id] = {
      collection,
      width,
      height,
      hash,
      widths,
      blur: `data:image/webp;base64,${blurBuf.toString("base64")}`,
      color,
    };
  }

  // Remove stale outputs (replaced or deleted masters).
  for (const name of readdirSync(OUT_DIR)) {
    if (!keep.has(name)) rmSync(join(OUT_DIR, name), { force: true });
  }

  writeFileSync(MANIFEST_PATH, JSON.stringify({ version: 1, photos }, null, 2) + "\n");

  for (const w of warnings) console.warn(`images: warning: ${w}`);
  for (const e of errors) console.error(`images: error: ${e}`);
  console.log(`images: ${Object.keys(photos).length} photo(s) processed, manifest written.`);
  if (errors.length || (STRICT && warnings.length)) process.exit(1);
}

main().catch((err) => {
  console.error("images: failed:", err);
  process.exit(1);
});
