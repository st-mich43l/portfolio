# Design system — Void Amethyst

## Direction

Editorial engineering publication: warm near-black or soft paper surfaces, a restrained amethyst accent, typographic hierarchy, thin rules and plain-text project rows. The personal monogram is geometric and separate from ApexVoid's product mark. Layout uses an asymmetrical portrait hero and varied section structures rather than repeated dashboard cards.

## Semantic tokens

Dark mode starts with background `#0C0A13`, surface `#14111D`, raised surface `#1C1728`, text `#F5F2FF`, secondary text `#B9B2C8`, border `#30283F`, and amethyst accent `#B79AFF`. Light mode starts with `#F8F7FC`, white surface, `#F0EDF7` raised surface, `#181322` text, `#514A5E` secondary text, `#E2DDEC` border and `#6D28D9` accent. Semantic CSS properties live in `src/styles/global.css` and are used by shared components.

## Type

Geist Sans and Geist Mono are self-hosted WOFF2 with separate Vietnamese subsets and OFL notices. The heading scale uses `clamp()` and the portrait reserves intrinsic dimensions to reduce layout shift. Fonts are served locally; only the Latin Geist face is preloaded.

## Interaction and accessibility

All links and controls have visible focus styles, the page includes a skip link, the menu exposes expanded state and closes on Escape, and reduced-motion preferences disable smooth scrolling/transitions. System, light and dark preferences are available from a labeled native select. Contrast and screen-reader behavior still require manual release review; an automated Lighthouse score is not a WCAG conformance claim.
