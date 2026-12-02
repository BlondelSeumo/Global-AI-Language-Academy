$ErrorActionPreference = 'Stop'

Set-Location (Split-Path $PSScriptRoot -Parent)

. "$PSScriptRoot\check-port.ps1"

Assert-FreePort 4000

if (!(Test-Path .\dist\index.html)) {
    throw 'Run npm run build first'
}

$env:NODE_ENV = 'production'
$env:GALA_LOCAL_PRODUCTION = 'true'
$env:GALA_PUBLIC_ORIGIN = 'https://academy.blondelseumo.com:8443'
$env:COOKIE_SECURE = 'true'
$env:PORT = '4000'

& node.exe --import tsx backend/server.ts

exit $LASTEXITCODE