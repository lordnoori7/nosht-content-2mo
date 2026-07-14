# Nosht — 2 months of content (twice daily, all platforms)

**60 days · 2 posts/day · 120 slots**, starting 2026-07-15 (change `START` in `gen/calendar-gen.js` and re-run to re-date).

Built on one editorial system — the same look as your Instagram feed: DM Sans + Instrument Serif italic accent, ink `#0d1f1c` / cream `#ede9e0`, teal `#3eb8a3`, Nosht wordmark + corner label + spec-table.

## The library (66 unique pieces, rotated)
- **54 static cards** (`media/cards/`) — 30 new editorial cards + 14 statement cards + 10 iOS-app posts (real App Store screens in iPhone mockups).
- **12 videos** (`media/videos/`) — 4 reels + 8 story-videos, each with its own copyright-free track.

Pillars: documentation & defensibility · positioning ("why Nosht") · app features · clinical life · hooks/quotes · iOS app showcase.

## Rotation logic
- **Slot A (08:00)** every day = a static card.
- **Slot B (17:30)** = a card on even days, a **video** on odd days (so TikTok/Reels get ~30 video posts over the two months).
- Each card is used ~1.7×, each video ~2.5× across the 60 days — spaced so nothing repeats within ~3 weeks.

## Platform routing (per row in the CSV)
- **Cards** → Facebook · Instagram · LinkedIn · X/Twitter · Threads (+ Pinterest).
- **Videos** → TikTok · Instagram (Reel) · Facebook · YouTube · LinkedIn · X.
- *Note:* TikTok only receives the video slots (it needs video), so it lands ~1 post/day, not 2 — 120 unique TikToks would need 120 videos. Everything else gets the full twice-daily cadence.

## Files
- `METRICOOL-IMPORT.csv` — 120 rows, ready to bulk-import (captions + hashtags + media URLs + per-platform flags).
- `CALENDAR.md` — human-readable day-by-day plan.
- `media/` — all cards + videos.
- `gen/` — the generators (edit copy or dates and re-run `node gen/calendar-gen.js`).

## Publish (Metricool)
1. **Host media:** this folder is pushed to the public repo `lordnoori7/nosht-content-2mo`; the CSV points at its `raw.githubusercontent.com/.../media/...` URLs.
2. **Import:** Metricool → Planner → Plan → Import → upload `METRICOOL-IMPORT.csv`. Date = YYYY-MM-DD, Time = HH:MM:SS, timezone Europe/London.
3. Review → schedule. (Free plan caps scheduled posts — import in batches if prompted.)
4. **Stories:** the 8 `stv*` videos also work as Instagram/Facebook **Stories** — add manually if you want IG to stay Stories-only.

## Notes
- LinkedIn: no hashtags in-post (put the nosht.io link in the first comment); TikTok captions carry hashtags.
- All copy is accurate to current facts (AI-assisted/you review · Solo £29 / Pro £49 · 49 templates · 68 leaflets · 14 tools · no audio · no patient identifiers). No "notes that write themselves" overclaim.
