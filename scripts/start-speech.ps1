$ErrorActionPreference='Stop'
Set-Location (Split-Path $PSScriptRoot -Parent)
. "$PSScriptRoot\check-port.ps1"
Assert-FreePort 8001
$env:GALA_WHISPER_MODEL='small'
$env:GALA_WHISPER_DEVICE='cpu'
$env:GALA_WHISPER_COMPUTE_TYPE='int8'
$env:GALA_ESPEAK_LIBRARY='C:\Program Files\eSpeak NG\libespeak-ng.dll'
$env:PHONEMIZER_ESPEAK_LIBRARY=$env:GALA_ESPEAK_LIBRARY
& .\speech\.venv\Scripts\python.exe -m uvicorn server:app --app-dir speech --host 127.0.0.1 --port 8001
exit $LASTEXITCODE
