param([Parameter(Mandatory=$true)][string]$Database,[Parameter(Mandatory=$true)][string]$DbUser,[Parameter(Mandatory=$true)][string]$Destination,[string]$PgBin='C:\Program Files\PostgreSQL\17\bin')
$ErrorActionPreference='Stop'
New-Item -ItemType Directory -Force -Path $Destination | Out-Null
$file=Join-Path $Destination ('gala-'+(Get-Date -Format 'yyyyMMdd-HHmmss')+'.dump')
& (Join-Path $PgBin 'pg_dump.exe') -h 127.0.0.1 -U $DbUser -d $Database -Fc -f "$file.partial" -w
if($LASTEXITCODE -ne 0){Remove-Item "$file.partial" -ErrorAction SilentlyContinue;throw 'pg_dump failed'}
& (Join-Path $PgBin 'pg_restore.exe') -l "$file.partial" | Out-Null
if($LASTEXITCODE -ne 0){throw 'Archive validation failed'}
Move-Item "$file.partial" $file
Get-FileHash $file -Algorithm SHA256
