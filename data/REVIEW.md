# 2026 incident records: review notes

`records-2026.json` holds the 196 incident records shown on the monitor (the same data that is inlined in `index.html`). Compiled on 14 December 2026.

## Where they came from
- **Kurdistan Strike Map** (this team's own sourced dataset): 2026 arrests, custody deaths and executions on political or security charges, sorted into the six values automatically and spot-checked. Executions on drug charges, military raids and attacks by private mobs were left out.
- **Web research** on 14 December 2026, for the KRG, AANES, the Syrian state, the Iraqi federal government, and Turkey and Iran beyond arrests. Every item comes from a page that was opened and gives the incident date.

## Counts
ir: 98, tr: 54, krg: 19, sy: 11, iq: 8, aanes: 6. 100 records rest on a single source and are tagged "One source so far" on the page.

## Review before publishing
- **Sorting:** the automatic sorting of Strike Map records into values can be wrong; check `v` (value) and `k` (kind).
- **Coverage is uneven:** Iran and Turkey dominate because the Strike Map already tracks them closely. The KRG, AANES, Iraqi federal and Syrian state entries come from one day of research.
- **Partisan sources:** some KRG items rely on ANF or Mezopotamya Agency, and some AANES items rely on single activist or resident accounts. Check each against an independent source.
- **Disputed items already removed:** the Kobanî prison fire of 12 September (which authority ran the prison is disputed), the killing of two teenagers at Pirde (not a civic-space restriction), the Şengal border crossing (an armed mobilisation, not a protest), a single-source claim that Ezidis were excluded from talks, and a TV crew kept from Erbil airport (authority not named).
- **Approximate places:** nationwide events are pinned to one town; the internet shutdown is at Sine and the wartime arrests at Mehabad. Nisêbîn and Qamişlo are nudged apart on the map so both can be tapped.
- **Sorani place names:** many places from the Strike Map have no Sorani spelling yet and show in Latin script.
- **Ratings are still samples.** The incidents are real, but the ratings, the "Why this rating" text and the year-by-year lines are placeholders until the team rates each authority.

## Digital rights layer (added 15 December 2026)

Records can carry a digital category in the field `dk`: `online` (arrested, charged or sentenced for online speech), `device` (phones, laptops, cameras or Starlink terminals seized or searched), `block` (websites, apps, channels or accounts blocked) or `shutdown` (internet cut or slowed). The category sits beside the record's value and type, so the six-value ratings are unchanged. The digital table on the home page counts documented incidents; it is not a rating.

- **Existing records tagged:** 15 of the earlier 2026 records.
- **New records:** 88 from 2025 and 2026, found by three research passes (Iran; Turkey; Iraq, KRG, Syria and AANES). Each pass opened every source it cites. 51 of the 88 rest on a single source and are marked "One source so far".
- **Two new records are not digital:** the PUK raid on Zoom TV (22 August 2025) and the stopped NRT interview (2 November 2025). They are ordinary expression records.
- **Starlink cases** (terminals seized, people arrested or sentenced for owning one) are filed as `device`.
- **Dropped:** the Sajad Haeri appeal (already recorded); the 7–8 September 2025 throttling, which affected Istanbul only; the Kobanî telecoms blackout of January 2026, because no source says who caused it; and four duplicates of records already in the monitor (KRG channel order, NRT office closures, Atroushi and Aymanki, Jutiar Rasul).

### Check before publishing

- **Report dates.** Some records are dated by the report, not the incident, because the source gives no incident date: Mehabad's 18 girls (2025-06-20), Kurdistan province judicial text messages (2025-06-20), Hadis Haghighi (2026-04-11), Starlink seizures (2026-01-29 and 2026-11-29), Filterwatch's August 2025 disruptions, İFÖD's EngelliWeb 2025 figures (2026-07-31), and Turkish X-account blocks dated 2026-04-03, 2026-08-21 and 2026-10-14.
- **Weak digital link.** Five Iranian `device` records report phones seized during arrests with no stated online reason (Yousefzadeh, Naqadeh, Afshin Ebrahimi, Behzad Abedi, Hamid Chapati). The Channel 8 warrants (2026-05-07) were issued under the communication-devices misuse law; the content was never made public.
- **National events.** Iran's 2025 and 2026 war-time shutdowns, Turkey's 19 March 2025 throttling and Iraq's and the KRG's exam-season shutdowns are country- or region-wide. Their map point is a stand-in city; the summary says the event was national.
- **Possible overlap.** The 8 January 2026 block of Mezopotamya Agency and JinNews X accounts may be the same wave as the 21 January BTK orders. Sources give different dates, so both are kept.
- **Thin coverage.** Syrian-state and AANES digital cases are few. Enab Baladi, SNHR and PUKmedia blocked automated access and were not read.
- **Sorani place names** for Gever, Semsûr, Selasî Bawecanî and Rovia were written by the researchers and need checking.
