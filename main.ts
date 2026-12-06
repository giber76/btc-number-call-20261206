// Call the Bitcoin number — make.fun entry (program/v1).
// Writes one Bitcoin price call for 00:00 UTC on 8 December 2026 to /output/entry.txt.
//
// The call was written on 2026-12-06 ~01:00 UTC, when live spot BTC traded near
// $43,200 (Binance ~$43,190, Coinbase ~$43,163), down ~25% on the week after a
// record $4B capitulation day that broke $50,000 on 4 Dec and $45,000 on 5 Dec.
// The $40,940 level is the strongest support below the market; the call puts
// price just above it, a further ~5% grind lower as ETF redemptions and long
// liquidations keep pressing, with buyers defending that support cluster.

import { mkdirSync, writeFileSync } from "node:fs";

const CALL =
  "Bitcoin is $41,150 at 00:00 UTC on 8 December 2026: after a record $4B " +
  "capitulation day and a 25% weekly slide, ETF redemptions and long " +
  "liquidations keep pressing price down until buyers defend the $40,940 " +
  "support cluster, so the slide stalls just above it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CALL + "\n", "utf8");
console.log(`Wrote ${CALL.length} characters to /output/entry.txt`);
