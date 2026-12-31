/**
 * Boost X Daily — edition 20261230
 * Bounty: boost-x-daily-20261230-2000
 * Account: @nabilavip
 * Play code: makefun-lamp-hornet-cable
 *
 * Four quote posts, each quoting a pool post that was liked from @nabilavip:
 * 1. Strangers Build Log — two strangers built a product in 3 days, then sold it.
 *    https://x.com/nabilavip/status/2138440384871276827
 * 2. AI Skills Stack — a marketer with no coding background, 60+ skills, past $30,000.
 *    https://x.com/nabilavip/status/2138440810576437739
 * 3. Whole Poster — a small shop window poster: typography, contrast, and street distance.
 *    https://x.com/nabilavip/status/2138442368013791404
 * 4. Stencil AI — a tattoo artist, past $580,000.
 *    https://x.com/nabilavip/status/2138445614191161814
 *
 * Timing: posts went live on 31 December 2026 starting 08:00 WIB, with random
 * gaps of 1, 5, and 12 minutes between them. The entry is submitted directly
 * after the fourth post goes live, because baseline scoring only counts
 * engagement after the entry is in; views are the tiebreak. Engagement
 * before submission counts for nothing, so there is no reason to wait.
 *
 * Each quoted pool post was liked from @nabilavip (4/4).
 */

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const BOUNTY = "boost-x-daily-20261230-2000";
const ACCOUNT = "@nabilavip";
const PLAY_CODE = "makefun-lamp-hornet-cable";
const POST_PATTERN = /^https:\/\/x\.com\/nabilavip\/status\/\d+$/;

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "POSTS.json"), "utf8");
const data: unknown = JSON.parse(raw);

if (
  typeof data !== "object" ||
  data === null ||
  !("posts" in data) ||
  !Array.isArray((data as { posts: unknown }).posts)
) {
  throw new Error("POSTS.json must be an object with a posts array");
}

const posts = (data as { posts: unknown[] }).posts;

if (posts.length !== 4) {
  throw new Error(`Expected exactly 4 posts, got ${posts.length}`);
}

for (const post of posts) {
  if (typeof post !== "string" || !POST_PATTERN.test(post)) {
    throw new Error(`Invalid post URL: ${String(post)}`);
  }
}

const urls = posts as string[];

if (new Set(urls).size !== urls.length) {
  throw new Error("Post URLs must be unique");
}

const statusIds = urls.map((url) => url.split("/status/")[1]);

if (new Set(statusIds).size !== statusIds.length) {
  throw new Error("Post status IDs must be unique");
}

console.log(`Bounty: ${BOUNTY}`);
console.log(`Account: ${ACCOUNT}`);
console.log(`Play code: ${PLAY_CODE}`);
console.log("Posts:");
for (const [index, url] of urls.entries()) {
  console.log(`${index + 1}. ${url}`);
}
