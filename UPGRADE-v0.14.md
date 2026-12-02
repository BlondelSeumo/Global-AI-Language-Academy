# GALA v0.14 upgrade
Stop API and Vite, back up project and PostgreSQL, extract source over project preserving .env. No new database migration required for this release. Run npm install, npm test, npm run build. Restart API and Vite in separate terminals.

Install Python 3.12 x64 alongside existing Python. From project root in PowerShell:

```powershell
py -3.12 -m venv speech\.venv
.\speech\.venv\Scripts\python.exe -m pip install --upgrade pip
.\speech\.venv\Scripts\python.exe -m pip install -r speech\requirements.txt
.\speech\.venv\Scripts\python.exe -c "from faster_whisper import WhisperModel; WhisperModel('small', device='cpu', compute_type='int8')"
$env:GALA_WHISPER_MODEL='small'
$env:GALA_WHISPER_DEVICE='cpu'
$env:GALA_WHISPER_COMPUTE_TYPE='int8'
.\speech\.venv\Scripts\python.exe -m uvicorn server:app --app-dir speech --host 127.0.0.1 --port 8001
```
Initial model download requires internet. Subsequent service startup uses cached model only. Keep terminal running. Check `Invoke-RestMethod http://127.0.0.1:8001/health`. In Voice Studio or Tutor select Local Whisper, record, stop, play, transcribe. Browser fallback is explicit. Test silence, wrong language, service stopped, permission denied, file upload, and offline transcription. Audio is not permanently stored; temporary files are removed after processing. Transcript similarity is not acoustic pronunciation assessment. No waveform or persistent assessment history in this increment. CPU/GPU selection via service environment variables; GPU requires compatible CUDA libraries. Windows integration not tested by author.
