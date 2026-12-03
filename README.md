# interchange

Parts interchange reference for every make and model: Honda, Acura, Toyota and Lexus from 1990 onwards.

Live site: https://interchange-7rdudh.freebuff.site

- `files/parts-finder/` — the whole static site (14 pages: all models, then one parts list per family).
- `deploy/` — Cloudflare Worker that serves the site as static assets.

Data is plain JavaScript arrays in the `*-data.js` files. Entries marked `uncertain` are unverified and must not be
shown as confirmed fits; `boltOn: false` entries are conversions, never direct fits; makes are never mixed.
