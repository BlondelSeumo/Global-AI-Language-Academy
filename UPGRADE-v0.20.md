# v0.20 — Stabilization and UAT
Back up the project, .env and PostgreSQL database before overlaying this source release. Stop API, Vite and speech processes with Ctrl+C in their respective terminals. Preserve .env, node_modules, speech/.venv and model cache. No schema migration or seed required from v0.19. Remove obsolete src/StudyPlan.tsx only (not studyPlan.ts). Extract the ZIP into the project root and overwrite source files.

Run `npm install`, `npm run check:source`, `npm test`, `npm run build`. Restart API with `npm run api` and Vite with `npm run dev` in separate terminals. Restart speech using the same v0.19 environment variables and command (see UPGRADE-v0.17.md). Run `powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\uat-smoke.ps1` from the project root. Refresh browser with Ctrl+F5.

Changes: case-insensitive module collision guard; React render recovery screen; bounded JSON API requests; parallel catalog/profile loading; database idle error handling; HTTP error handling and headers; explicit unsupported acoustic request feedback. No measured speedup is claimed. Local prototype only, not production security certification.

Rollback: stop services, restore backed-up v0.19 source including hotfix, restart. Database restoration is not needed for a source-only rollback unless data was independently changed.
