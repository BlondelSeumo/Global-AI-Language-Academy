# GALA v0.9 — Advanced learning and assessments

Back up the PostgreSQL gala database using pgAdmin and copy the existing project directory, including its .env. Stop both development servers. Extract this source over a copy of the existing project; preserve .env and do not replace the database. In PowerShell from the project directory:

```
npm install
npm run db:migrate
npm test
npm run build
```

Do not recreate the administrator or run a destructive database reset. The migration adds three assessment tables and two indexes, imports one question per eligible existing published lesson, and creates one default exam per populated language/level. Re-running it preserves existing question edits and attempts. Defaults: up to 25 questions, 20 minutes, 80% pass. Existing lesson practice remains separate from official examination results.

Start `npm run api` and `npm run dev` in separate terminals. Check `Invoke-RestMethod http://localhost:4000/api/health` for version 0.9. Open http://localhost:5173. Sign in as student and select Examinations. Answer questions, reload and resume, submit, review incorrect answers and inspect history. Sign in as admin to edit exam settings and questions and inspect results. Verify existing profile photo and progress. Check that a student cannot access admin endpoints or another student's attempt. Verify timeout rejects late answers and grades saved responses on next submission/resume. Existing catalog still exposes practice answers; these exams are formative, not secure high-stakes certification. New question bank entries can be created by administrators; exam definitions are seeded for populated levels only. Rerun migration after adding curriculum to seed missing definitions. No automatic synchronization of edits to existing seeded questions. The UI is primarily English for the new module.

SQL checks:
```
SELECT count(*) FROM public.lessons;
SELECT language,level,count(*) FROM public.question_bank GROUP BY language,level ORDER BY language,level;
SELECT id,score,passed,submitted_at FROM public.assessment_attempts ORDER BY started_at DESC;
```

Rollback: stop servers and restore the prior source and database backup if necessary. Restoring the backup discards subsequent changes. No live PostgreSQL integration or full npm build was run in the packaging environment; perform the above UAT before use.
