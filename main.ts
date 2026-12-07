// Christmas Day Bitcoin Call — a reasoned BTC forecast for 25 Dec 2026.
//
// Deterministic: writes the same fixed analysis text to /output/entry.txt
// on every run. No network access, no file reads outside this repo,
// no secrets, no randomness.
//
// Run with: node main.ts   (Node 22+ runs TypeScript directly)

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const ENTRY = `Bitcoin trades near $46,300 on 7 Dec 2026, rebounding from a $40,907 low on 5 Dec — its lowest since Jan 2024 — after an AI-encryption scare. The bounce is fragile: US spot ETFs lost $1.4bn in the first four December sessions (after a record -$5.8bn in November), and the Fed is expected to hike 25bp to 4.00-4.25% on 9 Dec. Offsetting that, perp funding has turned negative (Deribit 7-day avg -21% annualised) and Binance open interest has fallen to ~$5.1bn, signs the short side is crowded and leverage is flushed. Supply stays tight post-April 2024 halving, with ~20.1m of 21m BTC mined. Call: $44,000 on Christmas Day 2026, range $38,000-$52,000, confidence 55%. Wrong if ETF outflows exceed $1bn in a week, funding flips strongly positive, or the Fed signals a 50bp move.`;

// The grader runs this as `node /bot/main.ts` with cwd `/`, a read-only
// /bot, and an empty writable /output (MAKEFUN_OUTPUT_DIR=/output). Writing
// next to this file would fail there, so honour the env var first and only
// fall back to a local output/ dir for local runs.
const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ||
  join(dirname(fileURLToPath(import.meta.url)), "output");
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

const chars = [...ENTRY].length;
console.log(`Wrote ${outPath} (${chars} characters, ${Buffer.byteLength(ENTRY, "utf8")} bytes)`);
if (chars < 1 || chars > 800) {
  console.error("ERROR: entry must be 1-800 characters");
  process.exit(1);
}
