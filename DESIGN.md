# Design system: Kurdistan Democracy Monitor

The monitor should feel like a calm, serious public report. It should be easy to read for a long time, and the ratings should be the only strong colour on the page. The values below are the CSS variables at the top of `index.html`. Pages use the variable names, never raw values.

## Colour

| Token | Light | Dark | Role |
|---|---|---|---|
| `--bg` | #f7f6f2 | #15171a | Page background (warm off-white, not pure white) |
| `--surface` | #ffffff | #1d2024 | Cards, tables, header |
| `--ink` | #1d2125 | #e9e7e2 | Body text and headings (not pure black) |
| `--muted` | #5b6068 | #a4a8ae | Secondary text, labels, dates |
| `--line` | #dedbd3 | #33373c | Hairline borders and dividers |
| `--line-strong` | #bdb9b0 | #4a4f55 | Input and filter-button borders |
| `--off` | #e9e6df | #2a2e33 | Table header, hover, empty bar steps |
| `--primary` | #1f4f8f | #8fb4e8 | Links, active filters, selected record, focus ring |
| `--primary-soft` | #e6edf7 | #1f2b3b | Row hover, open record |
| `--note` / `--note-ink` | #fbf1d3 / #4d3b05 | #3a3220 / #f1dfa8 | Sample-data notice and tag |

**Rating scale**, used only for ratings:

| Rating | Colour | Text on it |
|---|---|---|
| Open | #2f7d52 | white |
| Narrowed | #e2bd3c | dark |
| Obstructed | #de8a3e | dark |
| Repressed | #c0432f | white |
| Closed | #2b2d31 (dark mode: #d9d6cf) | white (dark mode: dark text) |

Body text meets at least 4.5:1 contrast. Ratings always show the word as well as the colour.

## Typography

- **Headings:** Source Serif 4, weight 600. It gives the page the feel of a report.
- **Body and interface:** Public Sans, weights 400, 500 and 600.
- **Sorani:** Vazirmatn for all text, with a taller line height (1.8).

| Use | Size | Line height |
|---|---|---|
| h1 | 34–56px (fluid) | 1.12 |
| h2 | 26–36px (fluid) | 1.2 |
| h3, authority names | 18–19px | 1.3 |
| Lede | 19px | 1.65 |
| Body | 17px | 1.65 |
| Small text, labels | 13–15px | 1.25–1.55 |

Lines of running text are kept to about 56–65 characters.

## Spacing and layout

- **Spacing scale:** 4px based (4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64).
- **Sections:** 64px apart.
- **Content width:** 1200px, with 24px side padding.
- **Phones:** below 900px, everything stacks into one column.

## Shape and depth

- **Radius:** 8px on cards and panels, 4px on small squares and inputs, fully round on pills and filter buttons.
- **Borders:** 1px hairlines only.
- **Shadow:** one small shadow, used only on the active language button.

## Components

- **Rating pill:** the rating word on its rating colour, fully rounded.
- **Value square:** 28px, radius 4px, in the rating colour.
- **Value bar:** five rounded steps; the step for the rating is coloured and the rest use `--off`.
- **Filter buttons:** rounded pills with a hairline border. When active, they fill with `--primary`.
- **Language switch:** a segmented control. The active language sits on white.
- **Record list:** hairline dividers. The open record has a `--primary-soft` background and a 3px primary edge on the reading-start side.
- **Focus:** a 3px `--primary` outline on every interactive element.
- **Touch targets:** at least 40px high.

## Imagery and icons

- There are no photos or illustrations.
- The only icons are text arrows for the trend (↑ ↓ =).
- The incident map is the Strike Map's grey terrain relief, faded under the page colour, with rivers and lakes in muted blue and no state borders.
- On the map, each place is a dark circle, which turns primary blue when selected. A place with several records shows the count inside a larger circle. Labels sit beside their circle and are hidden where they would overlap.
- The value squares carry the step number (1–5), so the rating never depends on colour alone.
