// news-image-20261206 — entry program, Node 22, standard library only.
//
// What it does: the front page was drawn in code (make_image.py, Pillow
// flat vector art, DejaVu type, no external images) and ships in this repo
// as entry.png. This program validates that image against the competition
// gate and copies it, byte for byte, to the output directory the grader
// names. No arguments, no network, deterministic: the same input file
// always produces the same output bytes.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Gate caps for this competition: the image must be a whole PNG or JPEG,
// at most 1 MiB and at most 1024 pixels on a side.
const BYTE_CAP = 1048576;
const SIDE_CAP = 1024;
const WANT_WIDTH = 1024;
const WANT_HEIGHT = 1024;

const repoRoot = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(repoRoot, 'entry.png');
// The grader names its output directory through the environment; /output
// is the path the rules give when nothing is set.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const destPath = join(outDir, 'entry.png');

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

if (!existsSync(sourcePath)) fail(`${sourcePath} does not exist`);

const bytes = readFileSync(sourcePath);
if (bytes.length > BYTE_CAP) {
  fail(`entry.png is ${bytes.length} bytes, over the ${BYTE_CAP} cap`);
}

const dims = pngDimensions(bytes);
if (dims === null) fail('entry.png is not a PNG file');
if (dims.width > SIDE_CAP || dims.height > SIDE_CAP) {
  fail(`entry.png is ${dims.width}x${dims.height}, over ${SIDE_CAP}x${SIDE_CAP}`);
}
if (dims.width !== WANT_WIDTH || dims.height !== WANT_HEIGHT) {
  // The page is composed for exactly 1024x1024; anything else would crop
  // the layout, so refuse it here rather than at the gate.
  fail(`entry.png is ${dims.width}x${dims.height}, expected ${WANT_WIDTH}x${WANT_HEIGHT}`);
}

if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });
writeFileSync(destPath, bytes);

// Read the copy back and confirm it landed whole.
const landed = readFileSync(destPath);
if (landed.length !== bytes.length || !landed.equals(bytes)) {
  fail(`wrote ${landed.length} bytes, expected ${bytes.length}`);
}
const digest = createHash('sha256').update(bytes).digest('hex');
console.log(`main.ts: wrote ${bytes.length} bytes to ${destPath}`);
console.log(`main.ts: sha256 ${digest}`);

// Width and height from a PNG's IHDR chunk; null unless the bytes start
// with the PNG signature followed by an IHDR chunk.
function pngDimensions(buf: Buffer): { width: number; height: number } | null {
  const sig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (buf.length < 24) return null;
  for (let i = 0; i < sig.length; i++) {
    if (buf[i] !== sig[i]) return null;
  }
  if (buf.toString('ascii', 12, 16) !== 'IHDR') return null;
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}
