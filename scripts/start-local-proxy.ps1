$ErrorActionPreference='Stop'
Set-Location (Split-Path $PSScriptRoot -Parent)
. "$PSScriptRoot\check-port.ps1"
Assert-FreePort 8443
Get-Command caddy.exe -ErrorAction Stop | Out-Null
& caddy.exe run --config deploy/Caddyfile.local --adapter caddyfile
exit $LASTEXITCODE
