# AWS static deployment and rollback

## Target

Keep `https://mich43l.pro` on the existing private S3 origin with CloudFront OAC, ACM and Route 53. Production files come from `frontend/dist/`; Astro has no server runtime.

## Static path resolution

Astro emits directory indexes. The CloudFront Function in `infra/main.tf` maps `/portfolio/` and `/portfolio` to `/portfolio/index.html`, and likewise for `/vi/` routes. It leaves paths with an extension untouched. 403/404 origin responses resolve to the generated 404 document but retain HTTP status 404, avoiding a blanket homepage fallback.

## Release procedure

This is the proposed procedure; it has not been run against production:

1. Review and merge the feature branch through the repository's normal process.
2. Build from a clean checkout: `cd frontend && pnpm install --frozen-lockfile && BUILD_COMMIT_SHA=$(git rev-parse HEAD) pnpm build`.
3. Run artifact, budget, browser and accessibility checks from `docs/testing.md`.
4. Review `terraform fmt -check -recursive`, `terraform validate`, and an authenticated `terraform plan` with the configured backend. Confirm the plan keeps bucket, certificate, Route 53 records and state key; approve the CloudFront Function/distribution update.
5. Apply only after production review. Do not run `terraform destroy`, state edits, or change DNS/certificate resources.
6. Sync `frontend/dist/` to the existing bucket using the established approved credentials and current Terraform output: `aws s3 sync frontend/dist/ "s3://$(terraform -chdir=infra output -raw site_bucket_name)" --delete`. Review the deletion set first; it removes the old QR and unreviewed media from the public bucket. Ensure HTML and JSON use short revalidation caching, fingerprinted `/_astro/*` assets use long immutable caching, and the resume is update-aware. Do not use a broad invalidation unless reviewed.
7. Verify `/`, `/portfolio/`, `/vi/`, `/vi/portfolio/`, `/resume.pdf`, `/version.json`, sitemap, an unknown route and an unknown asset over HTTPS. Confirm unknown requests are 404 and assets have correct MIME types.

## Rollback

Retain the previous artifact and S3 object versions. Restore the prior artifact using the approved deployment mechanism and invalidate only affected HTML paths if necessary. If route behavior fails, revert the reviewed CloudFront Function association through Terraform. No infrastructure apply or production deployment was performed for AVP-1.
