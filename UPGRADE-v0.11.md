# GALA v0.11 — AI connectivity and curriculum expansion
Back up PostgreSQL and source, including your private .env. Stop both old terminals. Check port 4000 with Get-NetTCPConnection -LocalPort 4000 -State Listen; identify the owning process before stopping any stale GALA instance. Extract over v0.10, keeping .env. Append (or update) these lines in .env:

```
GALA_AI_PROVIDER=ollama
GALA_AI_MODEL=qwen2.5:7b
GALA_AI_KEY=
```

Run npm install, npm run db:migrate, npm test, npm run build. Start npm run api in one terminal and npm run dev in another. Verify http://127.0.0.1:4000/api/health reports version 0.11. Verify Ollama with Invoke-RestMethod http://127.0.0.1:11434/api/tags. Open AI Tutor and refresh AI connection. Local requests have a five-minute timeout. Cloud provider remains opt-in. Migration adds 60 starter lessons across A2–C2, preserving existing IDs, edits and attempts. New exam entries are created where missing; existing exam settings remain unchanged. Content is introductory coverage, not a comprehensive or validated CEFR course; review translations and expand question banks before formal use. No database reset is needed. For fresh installation use the existing README setup (seed before migration). Rotate any database password exposed in screenshots.
