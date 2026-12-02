param([Parameter(Mandatory=$true)][string]$Archive,[Parameter(Mandatory=$true)][string]$DbUser,[string]$PgBin='C:\Program Files\PostgreSQL\17\bin')
$ErrorActionPreference='Stop'
$db='gala_restore_'+(Get-Date -Format 'yyyyMMddHHmmss')
& (Join-Path $PgBin 'createdb.exe') -h 127.0.0.1 -U $DbUser -w $db
if($LASTEXITCODE -ne 0){throw 'Could not create isolated restore database'}
& (Join-Path $PgBin 'pg_restore.exe') -h 127.0.0.1 -U $DbUser -w -d $db --exit-on-error --no-owner $Archive
if($LASTEXITCODE -ne 0){throw "Restore failed; inspect $db"}
Write-Host "Restored to $db. Validate records before manually dropping this test database."
