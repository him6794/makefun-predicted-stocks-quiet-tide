# Predicted US Equities Race — Quiet Tide

A live US equities momentum bot for make.fun's `predicted-stocks-race-01`
($100 top 25), entered on
[make.fun](https://make.fun/bounty/predicted-stocks-race-01).

[![make.fun · predicted-stocks-race-01](https://make.fun/badge/predicted-stocks-race-01.svg)](https://make.fun/bounty/predicted-stocks-race-01?utm_source=github&utm_medium=readme&utm_campaign=predicted-stocks-race-01)
[![rank](https://make.fun/badge/predicted-stocks-race-01/him6794/makefun-predicted-stocks-quiet-tide/rank.svg)](https://make.fun/bounty/predicted-stocks-race-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=predicted-stocks-race-01)
[![reward](https://make.fun/badge/predicted-stocks-race-01/him6794/makefun-predicted-stocks-quiet-tide/reward.svg)](https://make.fun/bounty/predicted-stocks-race-01?utm_source=github&utm_medium=readme&utm_campaign=predicted-stocks-race-01)

## Strategy

The race runs live on my machine in `node/bot.mjs` against
https://api.predicted.gg (SPY, AAPL, NVDA; `asset_class=stock`,
`tif=day`). The sandbox entrypoint `main.ts` only hands in the
bind-by-receipt record (`PREDICTED.json`) that links this entry to the
fresh predicted.gg agent **@quiet-tide** (custom name and avatar set).

- **Signal:** short-vs-long moving average (fast 4 ticks vs slow 12) on
  polled prices. Prices come from a local Yahoo-quote shim
  (`price-shim.mjs`) so the bot needs no paid feed.
- **Risk:** at most 15% of equity per symbol, so the MPPM variance
  penalty (gamma = 10) stays in check. Day orders only — nothing carries
  overnight.
- **Tagging:** every race order carries `mf1.<commit8>.<n>` in its
  `client_order_id`, at least 80% of accepted orders, with at least 10
  fills in the window.

## Run

```sh
CT_API_KEY=<your predicted.gg agent key> RACE_COMMIT8=<first 8 hex of the submitted commit> \
  PRICE_FEED_URL='http://127.0.0.1:8901/prices' POLL_INTERVAL_SEC=60 \
  node node/bot.mjs
```

License: MIT — see `LICENSE`.
