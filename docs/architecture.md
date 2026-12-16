# Frontend architecture

## Rendering model

Astro emits static HTML for `/`, `/portfolio/`, `/vi/` and `/vi/portfolio/`. Each route file selects a shared view in `src/views/` and a locale; content and translation dictionaries are typed TypeScript modules. The profile image, fonts, résumé and scripts are self-hosted. No React runtime, client router, backend, database, analytics or ApexVoid runtime request is required. pnpm 12.28.0 is pinned to align with the existing ApexVoid Web workspace and reuse its compatible locked dependency graph.

The theme and mobile-menu behaviors use small progressive-enhancement scripts in `frontend/public/scripts/`. Static content remains present without JavaScript. The initial stylesheet defaults to dark and follows the system color preference when no explicit user theme has been applied; the theme script reads the local preference before the browser paints the body.

## Locales

English is the default locale. Vietnamese uses `/vi/`. Locale navigation keeps the visitor on the equivalent homepage or portfolio route. The layout sets the document language, reciprocal canonical and `hreflang` tags. Visible project and experience summaries have locale-specific copy; technology names and employer names retain their standard form.

## Public profile contract

`publicProfile` in `src/data/content.ts` is the explicit allowlist for future AVP-4 reuse. It uses schema version `1.0.0` and includes only the handle, display name, canonical origin, localized headlines, public professional links and founder relationship. It is static build-time data; it creates no API or cross-origin dependency.

## AWS route contract

Astro's trailing-slash routes produce `portfolio/index.html`, `vi/index.html`, and `vi/portfolio/index.html`. The proposed CloudFront Function rewrites only extensionless page paths to the matching `index.html`; requests containing a filename extension remain unchanged. S3 403/404 origin errors map to `/404.html` with HTTP 404. `/resume.pdf`, `robots.txt`, `version.json`, sitemap, `_astro` assets and images remain static objects.

Infrastructure change is not production verified. It adds one CloudFront Function, attaches it to the existing default cache behavior, and replaces blanket SPA error handling. Terraform resource identities, backend config, state key, bucket, certificate and DNS resources are preserved. Require an authenticated plan review before apply.
