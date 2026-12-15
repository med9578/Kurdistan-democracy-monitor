# Kurdistan Civic Space Monitor Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A single-page, four-language civic-space monitor that rates six governing authorities across Kurdistan and maps sample incident records.

**Architecture:** One self-contained `index.html` (data in an inline `DATA`/`AUTH` array, Leaflet map, all UI rendered from those arrays), published as a private claude.ai artifact. A Node test script loads the page in headless Chromium (Playwright) and checks behaviour.

**Tech Stack:** HTML/CSS/vanilla JS, Leaflet 1.9.4 + markercluster 1.5.3 from cdnjs, CARTO dark no-label tiles, Google Fonts (IBM Plex Sans, IBM Plex Sans Arabic, Noto Kufi Arabic), Playwright (pre-installed) for tests.

**Spec:** `docs/2026-12-14-civic-space-monitor-design.md`

## Global Constraints
- Authorities (ids): `tr` Turkish state, `ir` Iranian state, `iq` Iraqi federal government, `krg` KRG, `sy` Syrian state, `aanes` AANES.
- Rating scale (ids, worst last): `open`, `narrowed`, `obstructed`, `repressed`, `closed`.
- Freedoms: `expression`, `assembly`, `association`.
- Languages: `ku` Kurmancî, `ckb` Soranî (dir=rtl), `tr` Türkçe, `en` English; English is the source text.
- Place names follow Strike Map usage (Hewlêr, Silêmanî, Amed, Sine, Qamişlo...). State borders not drawn as solid lines; no state labels.
- Every rating and record is visibly marked SAMPLE until real, verified data replaces it.
- No CIVICUS name or branding on the page except as a cited reference for the scale.

## Review Focus
1. Sorani (RTL) layout: panels, record view and filters must mirror correctly and not overflow at 360px.
2. Filter to zero results (e.g. one authority + one freedom + a year with no records): list shows an empty message, map shows no pins, no script error.
3. Record with missing optional fields (no people count, one source, no translation for a language): falls back to English text, no "undefined" shown.
4. Phone width 360px: rating panel and record sheet usable, no horizontal scroll.
5. Text from data is escaped (a summary containing `<b>` renders as text).

---

### Task 1: Data model and sample data
**Files:** Create `index.html` (data block only + skeleton).
**Interfaces:** Produces `AUTH: {id,name:{en,ku,ckb,tr},rating,reason:{...},color}[]`, `DATA: {uid,date,auth,freedom,kind,place:{...},lat,lon,affected,summary:{...},sources:[{title,url}]}[]`, `T(key)` i18n lookup, `L10N` dictionary.
- [ ] Write test `tests/run.mjs` assertion: `AUTH.length===6`, every `DATA[i].auth` is in AUTH ids, every freedom valid.
- [ ] Run `node tests/run.mjs` → FAIL (no page).
- [ ] Add arrays (≥ 18 sample records, 3 per authority, all three freedoms covered, years 2024–2026).
- [ ] Run → PASS.

### Task 2: Map, pins, rating panel, list, record view, filters
**Files:** Modify `index.html`.
**Interfaces:** Consumes Task 1. Produces `render()`, `state={lang,auth:Set,freedom:Set,year}`, `openRecord(uid)`, `openAuthority(id)`.
- [ ] Tests: pins count equals filtered records; clicking an authority card opens its view with rating label; empty filter shows `.empty`; summary with `<b>` rendered as text; no console errors.
- [ ] Run → FAIL. Implement. Run → PASS.

### Task 3: Languages, RTL, phone layout, About
**Files:** Modify `index.html`.
- [ ] Tests: switching to `ckb` sets `dir=rtl` and translated title; at 360px `document.documentElement.scrollWidth<=360`; missing translation falls back to English.
- [ ] Run → FAIL. Implement. Run → PASS.

### Task 4: Publish
- [ ] Add `<meta name="claude:search">`; publish with publish_files (title "Kurdistan Civic Space Monitor", icon "map"); screenshot check once.
