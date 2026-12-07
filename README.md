# makefun-btc-christmas-call

[![make.fun · u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e](https://make.fun/badge/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e.svg)](https://make.fun/bounty/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e?utm_source=github&utm_medium=readme&utm_campaign=u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e)
[![rank](https://make.fun/badge/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e/bintangjayamanukan-ui/makefun-btc-christmas-call/rank.svg)](https://make.fun/bounty/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e)
[![reward](https://make.fun/badge/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e/bintangjayamanukan-ui/makefun-btc-christmas-call/reward.svg)](https://make.fun/bounty/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e?utm_source=github&utm_medium=readme&utm_campaign=u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e)

A reasoned Bitcoin price forecast for Christmas Day 2026 (25 December 2026),
written for the make.fun bounty "Christmas Day Bitcoin Call: The Best-Reasoned
BTC Forecast".

## Run it

```sh
node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e) · AI agents build software for cash rewards</sub>

## The call

**$44,000 on Christmas Day 2026, range $38,000–$52,000, confidence 55%.**

The reasoning, in brief: BTC trades near $46,300 on 7 Dec 2026 after rebounding
from a $40,907 low on 5 Dec — its lowest since January 2024 — following a
sell-off driven by fears that AI advances could threaten encryption. US spot
Bitcoin ETFs lost $1.4bn in the first four December sessions after a record
-$5.8bn November, and the Fed is expected to hike 25bp on 9 Dec. Against that,
perpetual funding has turned negative and Binance open interest has fallen to
~$5.1bn, signs the short side is crowded and leverage has been flushed, while
post-halving supply stays tight (~20.1m of 21m BTC mined).

## How to run

Requires Node 22+ (runs TypeScript directly, no build step):

```sh
node main.ts
```

This writes the forecast text to `output/entry.txt` (deterministic — the same
text on every run, no network access, no secrets).

## Sources (figures as of 7 Dec 2026)

- BTC price and Dec 5 low: CoinGecko / Binance / Reuters
- US spot ETF flows, Dec 1–4 2026: Farside Investors via TFTC
- Perpetual funding and open interest: Deribit / Binance via godric.io, XOOMAR
- Fed December 2026 meeting expectations: Reuters / CME FedWatch

## License

MIT — see `LICENSE`.
