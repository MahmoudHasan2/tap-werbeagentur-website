# DESIGN — TAP Werbeagentur

World: **Druckbogen** (press proof sheet). The site is a sheet coming off TAP's machines.

## Colour
| Token | Value | Role |
|---|---|---|
| `--paper` | #FFFFFF | Page ground (always white) |
| `--ink` | #10110D | Text, header field, rules |
| `--magenta` | #E6007E | Logo / process magenta: only what moves or acts (buttons, active nav bar, footer field) |
| `--magenta-deep` | #B80065 | Magenta used as small text on white (AA) |
| `--cyan` #00A3E0, `--yellow` #FFE500 | | Registration plates and colour bar only |
| `--rule` #E3E3DE, `--ink-soft` #55564F | | Hairlines, secondary text |

Header: ink field + 24-cell colour-control bar. Footer: full magenta field, white text, giant ink "TAP.".

## Type
Archivo variable (self-hosted via next/font), width axis.
- `.display` — 125% width, 800, -0.025em, line-height .95, auto hyphenation (German).
- `.display-wide` — 125% width, 700.
- `.label` — 112% width, 600, 0.7rem, 0.16em tracking, uppercase.
- Body 1.125rem / 1.7, measure ≤ 68ch.

## Shape
- Notched corner from the logo's cut letters: `.notch` (top-right) / `.notch-bl` (bottom-left), `--notch` 12–56px.
- No rounded cards; elevation by 2px ink rules or hairline grids (`gap-px bg-rule`).
- Crop marks (`<CropMarks/>` inside `.crop`) frame page titles, hero images, CTA band.

## Motion
- `<Register>`: headings print as offset C/M/Y plates (multiply) that converge into the ink on view; `hover` variant slips off register and snaps back.
- Page change (`app/template.tsx`): magenta sheet with registration marks wipes off the new page (0.85s), skipped on first load / reduced motion.
- `<Reveal>`: fade-up; `image` wipes in via clip-path. Content visible without JS.
- Buttons: ink/magenta fill slides in from the left.

## Components
Library (GreficLib, adapted copies in `components/ui`): arc-gallery-hero (home), card-fan-carousel (home gallery), zoom-parallax (Corporate Design), scroll-gallery (Werbetechnik), ferris-wheel-gallery (Textildruck products).
Own: `components/print.tsx`, `sections.tsx` (PageHead, Faq, Standort, CtaBand), `feature.tsx`, header, footer, WhatsApp button.
