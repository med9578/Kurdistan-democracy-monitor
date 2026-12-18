# Kurdistan Democracy Monitor

A monitor of democracy and democratic values across Kurdistan. It rates six
governing authorities (Turkish state, Iranian state, Iraqi federal government, Kurdistan
Regional Government, Syrian state, Autonomous Administration) on six values: expression and
the press, peaceful assembly, association, elections and participation, rule of law and fair
trial, and women's and minority rights. The scale runs Open, Narrowed, Obstructed,
Repressed, Closed (adapted from the CIVICUS Monitor). Documented incidents are listed and
plotted by latitude and longitude, without state borders.

**Ratings are hidden.** The incident records are real, compiled from published sources in
December 2026, and still under review (see `data/REVIEW.md`). The Open-to-Closed ratings in
`AUTH` are samples for testing the design, so the page does not show them: the scoreboard,
verdicts, year-by-year lines and the notice band are switched off. Once the team has set real
ratings, change `const SHOW_RATINGS=false;` to `true` in `index.html` to show them again.

## Files
- `index.html`: the whole site (data, styles and script in one file). Languages: Kurmancî,
  Soranî (right to left), Türkçe, English.
- `tests/run.mjs`: browser checks (Playwright): filters, empty results, escaping, right-to-left
  layout and 360px phone width in every language.
- `docs/`: design note and build plan.

## Editing the data
In `index.html`, `AUTH` holds each authority's ratings (`o` overall, `p` previous year,
`v` the six values, 0 = Open to 4 = Closed) and the reason. `DATA` holds incident records:
date, authority, value, kind, place, people affected, summary (per language, English
fallback) and sources (`[{title, url}]`).

## Running the checks
```bash
NODE_PATH=$(npm root -g) node tests/run.mjs index.html
```

## Map

The incident map uses the terrain, rivers and lakes from the Kurdistan Strike Map, with no state borders. To rebuild it, for example after changing the extent:

```bash
python3 tools/build_map.py PATH/TO/kurdistan-map/source index.html
```

## Before going live

- `og.png` is the preview image shown when the page is shared. Its full address points at https://med9578.github.io/Kurdistan-democracy-monitor/og.png; change it in `index.html` if the monitor moves.
- Fill in the yellow "To be added" boxes on the About page: who publishes the monitor, a secure way to reach the team, how reports are checked, and contact details.
- The About page text is in all four languages; record summaries and the "Why this rating" text are still English only.

## Records and the digital rights layer

All places and records live in `data/records.json`. After editing it, run:

```
python3 tools/apply_data.py
```

This writes the records into `index.html`. A record may have a `dk` field (`online`, `device`, `block` or `shutdown`) that puts it in the digital rights layer. See `data/REVIEW.md` for what still needs checking.
