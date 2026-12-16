# Docker local development

Docker is a convenience for local development and preview. AWS remains the production host.

```bash
docker compose up --build
```

Open <http://localhost:4321>. Source and public assets are mounted for Astro's development reload. Stop with `docker compose down`.

Build the static output natively with `cd frontend && pnpm install --frozen-lockfile && pnpm build`; the files are written to `frontend/dist/`. The production Docker target serves the same static artifact locally and is not a production deployment service.
