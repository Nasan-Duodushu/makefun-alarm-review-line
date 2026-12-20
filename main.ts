// "The Eviction Notice" — a five-star review written by someone
// who has lost every appeal since the clock arrived.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const verdict = "Five stars";
const charge = "it does not wake me up, it evicts me from sleep";
const footnote = "and the snooze button is merely the appeals process";
const review = `${verdict} — ${charge}, ${footnote}.`;

if (review.length > 140 || review.includes("\n")) {
  throw new Error(`review breaks the cap: ${review.length} chars`);
}
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), review, "utf8");
console.log(`entry.txt written (${review.length} chars)`);
