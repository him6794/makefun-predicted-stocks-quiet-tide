// Quiet Tide sandbox entrypoint for predicted-stocks-race-01 (Node 22,
// standard library only). The race itself runs live on my machine in
// node/bot.mjs against https://api.predicted.gg; this sandbox only hands
// the entry in, by copying the bind-by-receipt record from the
// repository root (/bot) to /output/PREDICTED.json. The receipt links
// this entry to the predicted.gg agent @quiet-tide: one far-below-touch
// resting BTC-USD limit order whose client_order_id is the
// deterministic bind nonce over the competition slug, the make.fun
// account id and the agent id. A receipt missing its handle, order or
// receipt fails loudly instead of submitting a half-finished entry.
// The Genesis Lock is checked at intake (agent created at/after
// 2026-12-21T20:45:00Z, no pre-window fills), so the receipt alone proves
// this entry is fresh, not carried over.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  const raw = readFileSync(join(BOT_DIR, 'PREDICTED.json'), 'utf8');
  const parsed = JSON.parse(raw) as { handle?: unknown; order?: unknown; receipt?: unknown };
  if (parsed.handle !== 'quiet-tide' || !parsed.order || !parsed.receipt) {
    throw new Error('PREDICTED.json has no handle, order and receipt — run node/bind.mjs first');
  }
  copyFileSync(join(BOT_DIR, 'PREDICTED.json'), join(OUTPUT_DIR, 'PREDICTED.json'));
} catch (err) {
  console.error(`PREDICTED.json could not be handed in from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
