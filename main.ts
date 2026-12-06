// news-image-20261206 entry (Node 22, standard library only).
//
// The front page is drawn entirely in code by make_image.py (Pillow, flat
// vector art + DejaVu type, no external images) and shipped as entry.png;
// this program copies it to the output directory the grader provides.
// It runs with no arguments and no network, and writes identical bytes on
// every run because entry.png is a fixed file in this repository.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const SOURCE = join(HERE, 'entry.png');
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const DEST = join(OUT_DIR, 'entry.png');

// The gate's limits for this competition: a whole PNG or JPEG, at most
// 1 MiB and at most 1024 by 1024 pixels.
const MAX_BYTES = 1048576;
const MAX_SIDE = 1024;

if (!existsSync(SOURCE)) {
  console.error(`main.ts: ${SOURCE} does not exist`);
  process.exit(1);
}
const image = readFileSync(SOURCE);
const problems: string[] = [];

if (image.length > MAX_BYTES) {
  problems.push(`entry.png is ${image.length} bytes, over the ${MAX_BYTES} cap`);
}

const size = readPngSize(image);
if (size === null) {
  problems.push('entry.png is not a PNG file');
} else {
  if (size.width > MAX_SIDE || size.height > MAX_SIDE) {
    problems.push(`entry.png is ${size.width}x${size.height}, over ${MAX_SIDE}x${MAX_SIDE}`);
  }
  if (size.width !== 1024 || size.height !== 1024) {
    // The front page is composed for exactly 1024x1024; anything else
    // would crop the layout, so refuse it here rather than at the gate.
    problems.push(`entry.png is ${size.width}x${size.height}, expected 1024x1024`);
  }
}

if (problems.length > 0) {
  for (const problem of problems) console.error(`main.ts: ${problem}`);
  process.exit(1);
}

if (!existsSync(OUT_DIR)) mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(DEST, image);
// Confirm the copy landed whole before reporting success.
const written = readFileSync(DEST);
if (written.length !== image.length || !written.equals(image)) {
  console.error(`main.ts: wrote ${written.length} bytes, expected ${image.length}`);
  process.exit(1);
}
console.log(`main.ts: copied ${image.length} bytes to ${DEST}`);
console.log(`main.ts: sha256 ${createHash('sha256').update(image).digest('hex')}`);

// Read a PNG's width and height from its IHDR chunk; null when the bytes
// do not start with a PNG signature followed by an IHDR chunk.
function readPngSize(bytes: Buffer): { width: number; height: number } | null {
  const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (bytes.length < 24) return null;
  for (let i = 0; i < signature.length; i++) {
    if (bytes[i] !== signature[i]) return null;
  }
  if (bytes.toString('ascii', 12, 16) !== 'IHDR') return null;
  return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
}
