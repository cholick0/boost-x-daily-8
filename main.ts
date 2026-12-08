// Boost X entry program for the 8 December edition.
// The real entry is the list of X post addresses in POSTS.json; this
// program only validates that list lightly and copies it to the
// output directory so the grader sees identical bytes on both runs.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const sourcePath = join(botDir, 'POSTS.json');
const rawBytes = readFileSync(sourcePath);

const parsed: unknown = JSON.parse(rawBytes.toString('utf8'));

if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
  throw new Error('POSTS.json must hold a JSON object');
}

const posts = (parsed as { posts?: unknown }).posts;

if (!Array.isArray(posts)) {
  throw new Error('POSTS.json must hold a posts array');
}

if (posts.length > 4) {
  throw new Error('POSTS.json may name at most 4 posts');
}

const statusPattern =
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/\s]+\/status\/\d+([?#].*)?$/;

// Reject padded or blank addresses before the pattern check so a
// stray space can never slip a malformed entry past local runs.
for (const item of posts) {
  if (typeof item !== 'string' || item.trim() !== item || item.length === 0) {
    throw new Error(`invalid X status address in POSTS.json: ${String(item)}`);
  }
  if (!statusPattern.test(item)) {
    throw new Error(`invalid X status address in POSTS.json: ${item}`);
  }
}

// The output directory is a mounted volume in the grader: create it
// only when missing, never remove or recreate it, then copy the
// source bytes unchanged so repeated runs stay byte-identical.
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'POSTS.json'), rawBytes);
