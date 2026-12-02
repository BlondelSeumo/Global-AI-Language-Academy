# GALA v0.8 upgrade (Windows)

Stop both running terminals with Ctrl+C. Back up the gala database using pgAdmin Backup (custom format), and copy the entire v0.7 project including .env to a separate directory. Extract this archive over the existing project; preserve .env. Do not run db:seed on an existing installation. In PowerShell:

```powershell
cd C:\Development\Global-AI-Language-Academy
npm install
npm run db:migrate
npm run build
npm test
npm run api
```

In a second PowerShell window:

```powershell
cd C:\Development\Global-AI-Language-Academy
npm run dev
```

Open http://localhost:5173 and sign in using existing accounts. Admin: Curriculum management appears above existing account controls. Create a draft lesson, edit JSON fields, publish, then sign out and back in as a student to refresh catalog. Archive instead of deleting. JSON import accepts up to 100 rows per operation; split exported catalogs into batches. Existing lesson IDs update existing records; omit ID for new records. Existing expanded activities are preserved and may require separate edits in a future release. CEFR codes are fixed; all six levels can receive lessons. Student: upload JPEG/PNG/WebP up to 500 KB from account bar, sign out and back in, verify image, then remove if desired. Images are stored in users.avatar, not browser storage. Do not expose this local prototype publicly.

Validation SQL:
```sql
SELECT status, count(*) FROM public.lessons GROUP BY status;
SELECT code,name,enabled FROM public.languages ORDER BY code;
SELECT email,role,avatar IS NOT NULL AS has_picture FROM public.users;
```
Expected initially: 204 published lessons, 12 enabled languages, existing accounts preserved. Check student cannot access /api/admin/content (403). Check draft and archived lessons absent from student catalog. Existing student sessions need reload/sign-in to see catalog changes.

Limitations: no live PostgreSQL or browser validation was possible in packaging environment; npm dependencies unavailable offline. JSON editor/import only; CSV, standalone course entities, rich media editor, separate vocabulary/grammar/assessment editors and advanced reports are deferred. Existing special introduction and expanded activities may use bundled content independently of edited base lesson. Back up before editing. If rollback is needed, stop processes and restore backed-up project and database together.
