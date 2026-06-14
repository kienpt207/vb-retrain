# Retain — Knowledge Garden Prototype

The full interactive prototype for **Retain** (calm, bilingual knowledge-recap app) — the design
source of truth. Covers all five surfaces plus the Add-knowledge modal and the floating Ask popup:

- **Overview** — collection tiles with health pills + recall-dot strips, import-trend chart,
  "Knowledge by category" breakdown, and the "Fading — longest unreviewed" review list.
- **Library** — category groups with filters and per-item recall.
- **Feed** — related-reading cards + full article detail view, save toggles.
- **Digests** — single-column weekly recap with one-click recall questions.
- **Ask** — corpus chat with conversation-history sidebar, scope chips, and source citations.

## Files
- `Knowledge Garden Prototype.dc.html` — the prototype (template + interaction logic).
- `support.js` — the Design Canvas runtime. It auto-loads React 18 + Babel from unpkg and boots
  the page on load. Keep it next to the `.dc.html` (referenced as `./support.js`).

## Running it
Serve the folder over HTTP — do **not** open via `file://` (the runtime fetches its own source,
which browsers block on the file protocol):

```bash
cd prototype
python -m http.server 8000
# open http://localhost:8000/Knowledge%20Garden%20Prototype.dc.html
```

Requires internet access for the unpkg CDN (React/Babel) and Google Fonts (Epilogue + Work Sans).

Verified headless (Playwright, served over HTTP): all five screens render, navigation and the
Add-knowledge modal work, and the console is error-free.
