// Call the Bitcoin number — make.fun entry (program/v1).
// Writes one Bitcoin price call for 00:00 UTC on 8 December 2026 to /output/entry.txt.
//
// The call was written on 2026-12-06 ~01:00 UTC, when live spot BTC traded near
// $43,200 (Binance ~$43,190, Coinbase ~$43,163), down ~25% on the week after a
// record $4B capitulation day that broke $50,000 on 4 Dec and $45,000 on 5 Dec.
// The $40,940 level is the strongest support below the market; the call puts
// price just above it, a further ~5% grind lower as ETF redemptions and long
// liquidations keep pressing, with buyers defending that support cluster.
//
// Reasoning behind the $41,150 call, in detail:
// - Capitulation: the record ~$4B single-day capitulation on 4 Dec was the
//   largest forced-selling flush of the cycle, breaking the $50,000 level
//   that had held for months and resetting positioning to the downside.
// - Momentum: the ~25% weekly slide into 6 Dec showed sellers still in
//   control, with no higher-low forming yet, so a bounce back above $43,000
//   by 8 Dec would need fresh buying that was not visible in flows.
// - Flows: spot ETF redemptions were running alongside long liquidations,
//   a two-way supply overhang that grinds price lower rather than gapping
//   it — hence a further ~5% drift down, not a crash to new lows.
// - Support: $40,940 is the strongest support cluster below the market,
//   where prior consolidation and bids stack up; buyers are expected to
//   defend it, so the slide stalls just above it at $41,150 instead of
//   breaking through toward $40,000.
// The call is therefore a continuation of the downtrend into support, not
// a reversal call and not a breakdown call: $41,150 sits in the narrow
// band where selling exhausts and defending bids first appear.

import { mkdirSync, writeFileSync } from "node:fs";

const CALL =
  "Bitcoin is $41,150 at 00:00 UTC on 8 December 2026: after a record $4B " +
  "capitulation day and a 25% weekly slide, ETF redemptions and long " +
  "liquidations keep pressing price down until buyers defend the $40,940 " +
  "support cluster, so the slide stalls just above it.";

// Output: write the single $41,150 call verbatim to entry.txt.
// The text (and therefore the entry value) is fixed — this revision only
// expanded the reasoning comments above; no executable logic changed.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CALL + "\n", "utf8");
console.log(`Wrote ${CALL.length} characters to /output/entry.txt`);
