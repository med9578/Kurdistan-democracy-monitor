# Kurdistan Democracy Monitor

A Justice Now monitor of democracy and democratic values across Kurdistan. It rates six
governing authorities (Turkish state, Iranian state, Iraqi federal government, Kurdistan
Regional Government, Syrian state, Autonomous Administration) on six values: expression and
the press, peaceful assembly, association, elections and participation, rule of law and fair
trial, and women's and minority rights. The scale runs Open, Narrowed, Obstructed,
Repressed, Closed (adapted from the CIVICUS Monitor). Documented incidents are listed and
plotted by latitude and longitude, without state borders.

**All ratings and records in `index.html` are sample data**, placeholders for testing the
design. They are not Justice Now assessments.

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
