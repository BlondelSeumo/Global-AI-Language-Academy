$ErrorActionPreference='Stop'
Set-Location (Split-Path $PSScriptRoot -Parent)
. "$PSScriptRoot\check-port.ps1"
$env:NODE_ENV='production'
$env:GALA_LOCAL_PRODUCTION='false'
$port = & node.exe -r dotenv/config -p 'process.env.PORT || 4000'
if ($LASTEXITCODE -ne 0) { throw 'Cannot read API port' }
Assert-FreePort ([int]$port)
if (!(Test-Path .\dist\index.html)) { throw 'Run npm run build first' }
& node.exe --import tsx backend/server.ts
exit $LASTEXITCODE
