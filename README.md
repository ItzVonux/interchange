# interchange

Bolt-on car parts interchange reference: pick your car, pick the part, see every other car you can pull that exact part from and bolt straight on. 55 makes, 2,440 cars, 1970 onwards. Direct bolt-on only; swaps and conversions are kept separate and never shown as direct fits.

Live site: https://interchangegarage.com

- `files/parts-finder/` — the whole static site (finder, per-family parts lists, data).
- `wrangler.jsonc` — Cloudflare Workers static-assets config; deploys `files/parts-finder/` as the `interchangegarage` worker.
- `deploy/` — earlier Cloudflare Worker setup.

Data is plain JavaScript arrays in the `*-data.js` files. Entries marked `uncertain` are unverified and must not be shown as confirmed fits; `boltOn: false` entries are conversions, never direct fits; makes are never mixed.
