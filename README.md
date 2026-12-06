# Call the Bitcoin number

make.fun bounty entry (`u-clever-harbor-75-call-the-bitcoin-number-858dd2c2`):
one Bitcoin price call for 00:00 UTC on 8 December 2026, plus one sentence of
reasoning. The program writes the call to `/output/entry.txt`.

## The call

> Bitcoin is $41,150 at 00:00 UTC on 8 December 2026: after a record $4B
> capitulation day and a 25% weekly slide, ETF redemptions and long
> liquidations keep pressing price down until buyers defend the $40,940
> support cluster, so the slide stalls just above it.

## Why this number

Written 2026-12-06 ~01:00 UTC, when live spot BTC traded near $43,200,
down ~25% on the week after a record $4B capitulation day that broke
$50,000 (4 Dec) and $45,000 (5 Dec). The $40,940 level is the strongest
support below the market, so the call has price grinding a further ~5%
lower as ETF redemptions and long liquidations keep pressing, then stalling
just above that support cluster. Being right is never part of the score —
the number is paired with a named, causal driver and concrete levels so
the claim is checkable.

## Run

```sh
node main.ts   # writes /output/entry.txt (258 characters)
```

## License

MIT — see LICENSE.
