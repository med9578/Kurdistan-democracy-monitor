# Kurdistan Civic Space Monitor: short design

## Intent
A CIVICUS-Monitor-style tracker of civic freedoms (expression, peaceful assembly, association)
across all of Kurdistan, published by Justice Now as a sister site to the Kurdistan Strike Map.

## Decisions (from the conversation)
- Covers all four parts. Ratings are given per **governing authority**, not per part:
  Turkish state, Iranian state, Iraqi federal government, KRG, Syrian state, AANES.
- Every record names the authority responsible. Kurdish authorities are rated like the states.
- The land is drawn whole; state borders dashed; Kurdish place names (Strike Map rules).
- A separate page built from the Strike Map's look and approach; the Strike Map is not changed.
- Ships with clearly labelled sample records only; Justice Now supplies real, verified data.

## Approaches considered
1. Fork the Strike Map into a separate monitor (chosen): reuses the visual system, four
   languages and record design; keeps strike data and civic-space data from burying each other.
2. Add civic space as a layer of the Strike Map: one place, but mixes two questions on one map.
3. Build from scratch: no reuse; slower, and loses the shared identity.

## What gets built
- Map: incident pins coloured by authority, icon by freedom (expression / assembly / association).
- Rating panel: six authorities, each with a five-step rating (Open, Narrowed, Obstructed,
  Repressed, Closed), a short reason, and a count of records.
- Authority view: rating, reason, record timeline; filters by freedom and year.
- Record view: date, place, authority, freedom, kind (detention, protest dispersed, outlet
  closed, ...), people affected, summary, sources.
- Languages: Kurmancî, Soranî (RTL), Türkçe, English, same switcher as the Strike Map.
- About: method for ratings, language rules, sample-data notice.

## Left to the builder
- Base map: dark no-label tiles with our own labels (the Strike Map's embedded relief and
  outline can be copied in later).
- Sample ratings are placeholders marked SAMPLE, not assessments.
