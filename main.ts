// BTC Tomorrow: Sharpest Price Call Wins
// Entry program for make.fun bounty
// u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94
//
// Writes ONE original BTC price call for tomorrow (Wednesday 9 December 2026)
// to /output/entry.txt. The call is baked into this file: the grader sandbox
// has no network, so nothing is fetched at runtime.
//
// Live context at build time (Tue 8 Dec 2026 ~12:00 WIB, CoinGecko):
// BTC $47,259 | 24h range $46,159-$48,702 | -0.44% 24h | -21.8% 7d | ATH $126,080.
// Sharp multi-day downtrend; the December FOMC decision lands in the next
// ~24-48h and is the dominant near-term catalyst.
//
// Thesis: oversold bounce. After a -21.8% week, BTC holds the $46,159 24h low
// and snaps back as FOMC rate-cut bets lift risk assets into the decision.
// A bounce target of $49,500 sits just above the 24h high ($48,702), keeping
// the call ambitious but reachable in one session; a close below the 24h low
// would instead confirm continuation of the downtrend, so it is the clean
// invalidation line.

import { mkdirSync, writeFileSync, existsSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// Key levels from the live 24h range at build time.
const RANGE_LOW = 46159; // 24h low — invalidation if the day closes below it
const RANGE_HIGH = 48702; // 24h high — reclaimed on the way to the target
const TARGET = 49500; // bounce target for end of Wednesday 9 December

// The call: exactly two sentences, committed direction, one catalyst,
// one exact invalidation level. Target $49,500; invalidation below $46,159.
const CALL =
  `Bitcoin bounces to $${TARGET.toLocaleString("en-US")} by the end of Wednesday 9 December, reclaiming ` +
  `$${RANGE_HIGH.toLocaleString("en-US")} as the December FOMC decision leans dovish and rate-cut bets lift ` +
  `risk assets. Invalidated if BTC closes the day below $${RANGE_LOW.toLocaleString("en-US")}.`;

function main(): void {
  // Create the output directory if missing. Never remove the directory
  // itself: the grader mounts it as a volume. Only clear stale contents.
  if (!existsSync(OUTPUT_DIR)) {
    mkdirSync(OUTPUT_DIR, { recursive: true });
  } else {
    // Stale output from a previous run: clear only the directory's contents.
    for (const entry of readdirSync(OUTPUT_DIR)) {
      rmSync(join(OUTPUT_DIR, entry), { recursive: true, force: true });
    }
  }

  const text = CALL.trim();
  // Guard the gate before writing: the harness requires 1-400 chars.
  if (text.length < 1 || text.length > 400) {
    throw new Error(`Call must be 1-400 chars, got ${text.length}`);
  }
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (sentences.length < 1 || sentences.length > 2) {
    throw new Error(`Call must be 1-2 sentences, got ${sentences.length}`);
  }

  writeFileSync(OUTPUT_FILE, text + "\n", "utf8");
  console.log(`Wrote ${text.length} chars to ${OUTPUT_FILE}`);
  console.log(`Sentences: ${sentences.length}`);
  console.log(text);
}

main();
