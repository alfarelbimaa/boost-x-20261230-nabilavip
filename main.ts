/**
 * Boost X daily entry for @nabilavip — 30 December 2026 edition.
 *
 * Four quote posts went live on 31 December 2026 from 08:00 WIB,
 * spaced by short random gaps, each quoting a fresh @makefunai pool
 * post and liking that pool post from the same account:
 *
 *   1. Strangers Build Log — two strangers, three days, one product
 *      built together and put on sale.
 *   2. AI Skills Stack — a marketer with no coding background selling
 *      a pack of 60+ marketing skills past $30,000.
 *   3. The Whole Poster — a single poster brief for a small shop
 *      window, where distance and contrast decide everything.
 *   4. Stencil AI — a tattoo artist turning his own craft into an
 *      app past $580,000 in revenue.
 *
 * The entry goes in right after the fourth post: the scoring
 * baseline is taken when the entry lands, so engagement gathered
 * before that moment would count for nothing.
 */

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const BOUNTY = "boost-x-daily-20261230-2000";
const ACCOUNT = "nabilavip";
const PLAY_CODE = "makefun-lamp-hornet-cable";
const WANTED = 4;
const SHAPE = /^https:\/\/x\.com\/nabilavip\/status\/\d+$/;

const folder = dirname(fileURLToPath(import.meta.url));
const parsed = JSON.parse(readFileSync(join(folder, "POSTS.json"), "utf8"));
const posts: unknown = parsed.posts;

if (!Array.isArray(posts) || posts.length !== WANTED) {
  throw new Error(`expected exactly ${WANTED} post URLs`);
}
const seen = new Set<string>();
for (const post of posts) {
  if (typeof post !== "string" || !SHAPE.test(post)) {
    throw new Error(`bad post URL: ${String(post)}`);
  }
  if (seen.has(post)) {
    throw new Error(`duplicate post URL: ${post}`);
  }
  seen.add(post);
}

console.log(`${BOUNTY} entry by @${ACCOUNT} (${PLAY_CODE})`);
for (const [index, post] of posts.entries()) {
  console.log(`${index + 1}. ${post}`);
}
