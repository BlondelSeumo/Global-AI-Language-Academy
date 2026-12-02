# v0.21: follow UPGRADE-v0.21.md.
# v0.20: follow UPGRADE-v0.20.md and UAT-v0.20.csv.
# v0.19: see UPGRADE-v0.19.md for optional acoustic phoneme setup.
# v0.8: See UPGRADE-v0.8.md for existing installations. Run db:migrate before db:seed for new installations.

> v0.7: Follow UPGRADE-v0.7.md before using the older v0.6 instructions below. Authentication is now mandatory; browser-only mode is removed.

# Global AI Language Academy 0.6
Local development only. No authentication yet; do not expose Vite, API or PostgreSQL to the network. One profile per browser/origin; browser ID is not an account. Preserve v0.5 and export progress before upgrade. Use the same Edge browser and localhost:5173. To transfer from another browser use Settings > Import progress.

## Windows installation
Install Node.js 22.12+ (or a supported newer LTS) and PostgreSQL 16 or newer with pgAdmin. Keep PostgreSQL on port 5432. In pgAdmin connect as postgres, open Query Tool on postgres database and execute each statement separately (choose your own password):

```sql
CREATE ROLE gala_app LOGIN PASSWORD 'YOUR_PASSWORD';
CREATE DATABASE gala OWNER gala_app;
```

In PowerShell in the extracted project root:

```powershell
Copy-Item .env.example .env
notepad .env
npm install
npm run db:seed
npm test
npm run build
```

Replace CHANGE_ME in DATABASE_URL with the chosen password (URL-encode reserved characters). Do not commit .env. Seed creates schema and imports the existing lessons, translations, expanded metadata and introduction asset in a transaction. Rerunning seed updates seeded content, so back up custom edits first; student profiles are not touched.

Start API in one PowerShell window: `npm run api`. In a second window: `npm run dev`. Open http://localhost:5173 in Edge. Keep both windows open. Stop the old Vite instance first. Health: `Invoke-RestMethod http://localhost:4000/api/health`. Catalog: `(Invoke-RestMethod http://localhost:4000/api/catalog).lessons.Count`. API port is 4000; if changed also change Vite proxy. Production preview is not configured for API access.

## Data and behavior
PostgreSQL tables: languages, levels, lessons (JSONB content, translations and expanded metadata), curriculum_assets, student_profiles (JSONB progress snapshot). All six level codes are stored; only existing A1/A2 lessons are populated. UI currently supports A1/A2 catalog loading. No normalized per-exercise tables or admin editor yet. The bundled curriculum is retained for offline fallback. At startup the app loads the database catalog, then retrieves the browser's profile by UUID. If a saved database profile differs, choose which copy to keep. First launch imports browser progress automatically. Settings import can migrate an exported backup. Profile updates are queued and saved locally immediately; database save status appears in the UI. If the API is down, restart after restoring it and choose the browser copy to upload offline changes. No automatic multi-device merging. Avoid simultaneous tabs editing the same profile. Reset local data also syncs the reset to the database when connected. Export progress before reset. Browser speech remains unchanged; Edge Arabic voice is recommended.

## API
GET /api/health; GET /api/catalog; GET /api/lessons?language=ar&level=A1; GET and PUT /api/profiles/:uuid. API binds loopback. Profile validation is basic; no authentication or authorization. Database edits appear after browser reload. Seed overwrites seeded curriculum on rerun.

## Acceptance
Check health, catalog count, all language counts, Arabic speech, previous progress, new completion saved in PostgreSQL, reload, offline fallback and recovery, backup import/export, goal 150, assessment and mastery. In pgAdmin on gala: SELECT id, updated_at, profile->>'name' FROM student_profiles; SELECT language,level,count(*) FROM lessons GROUP BY language,level ORDER BY language,level;

## v0.10
See [UPGRADE-v0.10.md](UPGRADE-v0.10.md) for real AI tutor configuration and validation.

## v0.11
See [UPGRADE-v0.11.md](UPGRADE-v0.11.md).

## v0.25
See [UPGRADE-v0.25.md](UPGRADE-v0.25.md) for local HTTPS UAT and public deployment.
