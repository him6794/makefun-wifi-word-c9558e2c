// Entry for make.fun's u-bryanphan-one-word-for-your-wi-fi-speed-right-now-c9558e2c.
// Writes one word for Wi-Fi speed + a short note (<=8 words, <=100 chars; total <=180 chars).
// Second pass: tightened to "Sedimentary" + vivid 6-word moss image for instant laugh.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const WORD = 'Sedimentary';
const NOTE = 'Even the loading spinner grew moss.';
const TEXT = `${WORD} — ${NOTE}`;

const noteWords = NOTE.trim().split(/\s+/).length;
if (noteWords > 8 || NOTE.length > 100 || TEXT.length > 180 || /[\r\n]/.test(TEXT)) {
  throw new Error(`invalid entry words=${noteWords} note=${NOTE.length} total=${TEXT.length}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), TEXT, 'utf8');
