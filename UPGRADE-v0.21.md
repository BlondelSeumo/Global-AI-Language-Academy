# v0.21 — Curriculum and examination expansion
Upgrade from v0.20. Stop frontend, API and speech services; back up project and PostgreSQL database. Extract over existing project; preserve .env, speech/.venv and model caches.

```powershell
npm install
npm run check:source
npm test
npm run build
npm run db:migrate
```
Migration adds 72 lessons and 288 linked practice questions (assuming published lessons), without overwriting existing lesson IDs, question IDs or attempts. It preserves exam settings by default. To optionally increase legacy one-question, 20-minute, 80%-pass enabled exams to up to 10 available questions, run `npm run db:migrate -- --expand-exams`. This also affects intentionally configured exams matching those defaults; use admin settings instead if needed. Existing open attempts retain their original snapshots. No reseed required. For a fresh installation follow earlier README setup including seed before migration.

Start `npm run api`, `npm run dev`, and the existing speech startup command in separate terminals. Run `powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\uat-smoke.ps1`.

UAT: verify new lesson in each level and language, translations, audio, writing, progress, examination filters, question counts, resume and submit, previous history, and migration rerun. Check admin-edited content is unchanged. New content is draft educational material, not a complete or accredited CEFR curriculum. English learners use French prompts in the existing examination bank convention. New questions test translation recognition, not productive proficiency. Native-speaker review required. Full npm build and PostgreSQL integration not tested in packaging environment.
