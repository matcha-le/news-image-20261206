// news-image-20261206 entry: copies this repository's front-page image to
// the output directory as entry.png. Node 22, standard library only, no
// network. The copy is byte-for-byte, so two runs write identical bytes.
//
// Local run:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const MAX_BYTES = 1024 * 1024;
const MAX_EDGE = 1024;

const source = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, 'entry.png'));

// Local gate pre-check: warn (on stderr) if the image would break the
// competition limits, so a bad image is caught before submission.
const bytes = statSync(source).size;
if (bytes > MAX_BYTES) {
  console.error(`entry.png is ${bytes} bytes, over the ${MAX_BYTES}-byte cap`);
}
const head = readFileSync(source).subarray(0, 24);
const isPng =
  head.length >= 24 &&
  head[0] === 0x89 && head[1] === 0x50 && head[2] === 0x4e && head[3] === 0x47 &&
  head.toString('ascii', 12, 16) === 'IHDR';
if (!isPng) {
  console.error('entry.png does not start with a PNG IHDR header');
} else {
  const width = head.readUInt32BE(16);
  const height = head.readUInt32BE(20);
  if (width > MAX_EDGE || height > MAX_EDGE) {
    console.error(`entry.png is ${width}x${height}, over the ${MAX_EDGE}x${MAX_EDGE} cap`);
  }
  // A whole PNG ends with the 12-byte IEND chunk; flag a truncated file.
  const tail = readFileSync(source).subarray(-12);
  if (tail.length < 12 || tail.toString('ascii', 4, 8) !== 'IEND') {
    console.error('entry.png does not end with a PNG IEND chunk');
  }
}
