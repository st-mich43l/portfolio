# Design system — Architectural Amethyst

## Direction

An engineering portfolio set like an editorial page: the person's name leads, content sits on open layouts separated by rules and spacing, and amethyst is used for emphasis only. Decoration (hero grid, ambient gradient, portrait corner marks and orbit) never carries information. Each kind of content has its own shape:

| Content | Pattern |
| --- | --- |
| Capabilities | Four-column open index with an accent tick |
| Featured projects (home) | Two-column editorial entries: problem, contribution, reported figure, stack |
| Projects (portfolio) | Case rows with a problem / contribution / stack definition list |
| Career | Timeline with a period rail |
| Skills | Two-column definition table; no badges |
| Education, certifications, awards | Three ruled columns |
| ApexVoid | Tinted band with the official mark and a product matrix, each product keeping its own mark |
| Contact | Heading beside a list of channels |

## Colour tokens

Defined in `src/styles/global.css`.

| Token | Dark | Light |
| --- | --- | --- |
| `--bg` | `#0D0A15` | `#FAF9FC` |
| `--surface` | `#17111F` | `#FFFFFF` |
| `--elevated` | `#21192D` | `#F1EDF7` |
| `--primary` (button fill, white text) | `#7951D2` | `#673AB7` |
| `--accent` (decoration) | `#B49AFA` | `#8B5CF6` |
| `--accent-text` (small text) | `#B49AFA` | `#673AB7` |
| `--text` | `#F7F3FF` | `#1D152B` |
| `--muted` | `#B4ABBF` | `#625A70` |
| `--border` | `#342642` | `#E4DDED` |

Light `#8B5CF6` does not reach 4.5:1 on the light background for small text, so text uses `--accent-text`.

## Type

Plus Jakarta Sans for headings, Geist Sans for body and interface text, Geist Mono for metadata. All are self-hosted variable WOFF2 (Latin and Vietnamese subsets) in `src/assets/fonts/`, fingerprinted into `/_astro/` at build time. SIL OFL notices are published under `/fonts/`. Metric-matched Arial fallbacks limit layout shift.

| Element | Mobile → desktop | Weight |
| --- | --- | --- |
| Name (`h1`) | 38 → 72px | 700 |
| Professional title | 21 → 30px | 600 |
| Section heading | 26 → 40px | 680 |
| Project heading | 19 → 24px | 600 |
| Body | 15 → 17px, line-height 1.7 | 400 |
| Navigation | 14 → 15px | 500 |
| Metadata | 11 – 12px | 400 – 500 |

Negative tracking is used on headings only. A browser test holds the main sizes inside these ranges.

## Identity

The monogram is an M whose last stem stands apart in amethyst, cut at 45 degrees. It has no tile or container. Sources: `components/Logo.astro`, `public/favicon.svg`, `public/brand/mich43l-mark.svg` (follows the system colour scheme) and the two wordmarks, named for the background they sit on. `scripts/render-brand-images.mjs` renders the social card and touch icon. The ApexVoid black hole is copied unchanged from `apexvoid-web` and is used only for ApexVoid.

## Layout and breakpoints

Content width is at most 1240px. The navigation collapses to a menu at 1040px; the header résumé button shows from 1200px. The hero stacks, identity first, at 760px.

## Interaction

The theme control is a radio group (light, dark, system) and the language switcher is a pair of links with `aria-current`. Focus uses a visible outline. Motion is a short position-only entrance, button and link hover states and the portrait corner marks; `prefers-reduced-motion` turns all of it off. Tailwind contributes its theme and preflight layers only, so no utility class can collide with a component class.

Manual screen-reader review is still required; automated scores do not establish WCAG conformance.
