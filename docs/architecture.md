# Frontend architecture

## Rendering model

Astro emits static HTML for `/`, `/portfolio/`, `/vi/` and `/vi/portfolio/`. Each route file selects a shared view in `src/views/` and a locale; content and translation dictionaries are typed TypeScript modules. The profile image, fonts, résumé and scripts are self-hosted. No React runtime, client router, backend, database, analytics or ApexVoid runtime request is required. pnpm 12.28.0 is pinned to align with the existing ApexVoid Web workspace and reuse its compatible locked dependency graph.

The theme and mobile-menu behaviors use small progressive-enhancement scripts in `frontend/public/scripts/`. Static content remains present without JavaScript. The initial stylesheet defaults to dark and follows the system color preference when no explicit user theme has been applied; the theme script reads the local preference before the browser paints the body.

## Locales

English is the default locale. Vietnamese uses `/vi/`. Locale navigation keeps the visitor on the equivalent homepage or portfolio route. The layout sets the document language, reciprocal canonical and `hreflang` tags. Visible project and experience summaries have locale-specific copy; technology names and employer names retain their standard form.

## Public profile contract

`publicProfile` in `src/data/content.ts` is the explicit allowlist for later reuse. Schema version `1.1.0` includes the handle, display name, canonical origin, public professional links, the founder relationship and, per locale, the headline, disciplines, tagline, summary, six capability names, the featured projects with their canonical URLs and the six impact figures. It is derived from the content modules at build time and creates no API or cross-origin dependency.

For the future `apexvoid.net/portfolio/` page, the concise summary is `localized.<locale>.summary`; that page should copy the contract at its own build time and link to `https://mich43l.pro` as canonical. Nothing in ApexVoid production has been changed.

## AWS route contract

Astro's trailing-slash routes produce `portfolio/index.html`, `vi/index.html`, and `vi/portfolio/index.html`. The proposed CloudFront Function rewrites only extensionless page paths to the matching `index.html`; requests containing a filename extension remain unchanged. S3 403/404 origin errors map to `/404.html` with HTTP 404. `/resume.pdf`, `robots.txt`, `version.json`, sitemap, `_astro` assets and images remain static objects.

Infrastructure change is not production verified. It adds one CloudFront Function, attaches it to the existing default cache behavior, and replaces blanket SPA error handling. Terraform resource identities, backend config, state key, bucket, certificate and DNS resources are preserved. Require an authenticated plan review before apply.
