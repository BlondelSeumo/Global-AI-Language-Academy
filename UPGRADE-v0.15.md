# GALA v0.15 — Fluency and recognition diagnostics
Back up project and database; stop Vite, API and Whisper. Extract over existing project, preserving .env and speech/.venv. No schema change. Run npm install, npm test, npm run build. Restart API (npm run api), frontend (npm run dev), and speech in separate terminals. Speech startup from project root:
```powershell
$env:GALA_WHISPER_MODEL='small'
$env:GALA_WHISPER_DEVICE='cpu'
$env:GALA_WHISPER_COMPUTE_TYPE='int8'
.\speech\.venv\Scripts\python.exe -m uvicorn server:app --app-dir speech --host 127.0.0.1 --port 8001
```
Check /health on port 8001 and /api/health on port 4000. Record a 10-second sentence and transcribe locally. If failure persists, inspect Python terminal for decoding or inference traceback; test a known-good WAV via file upload. This release explicitly prefers WebM/Opus, decodes bytes in memory, and distinguishes decode from inference errors. It reports word timestamps, recognition confidence, rate and internal pauses; these are estimates, not acoustic pronunciation scores. No phoneme alignment or validated pronunciation scoring yet. Windows/browser/model integration requires local validation.
