# GALA v0.25 — production stabilization

No database migration, seed, account recreation or data deletion is required. Existing curriculum and business routes are unchanged. Local production uses the same HTTPS, secure-cookie and exact-origin rules as public production, with a process-only override for https://localhost:8443. Do not browse port 4000 directly in production.

## 1. Backup and overlay
Stop GALA API, Vite, speech and Caddy consoles with Ctrl+C (or stop their named services). Back up the project and .env privately, and take a PostgreSQL custom-format backup using scripts/backup.ps1 (see v0.24 guide for PGPASSFILE and restore testing). Verify backup before proceeding. Extract this ZIP to a temporary folder, then copy its contents over C:\Development\Global-AI-Language-Academy. Do not mirror/delete destination files. Preserve .env, speech/.venv, models and database. Rotate previously exposed credentials before public launch.

From project root in PowerShell:
```powershell
Remove-Item Env:NODE_ENV -ErrorAction SilentlyContinue
npm ci
npm test
npm run build
npm audit
```
Stop if any command fails. No db:seed or db:migrate is needed. Use a Node version supported by the installed Vite release.

## 2. Local HTTPS UAT
Install Caddy from https://caddyserver.com/download and make caddy.exe available on PATH. Open three separate PowerShell consoles in the project root. Run one command per console:
```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\start-speech.ps1
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\start-local-production.ps1
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\start-local-proxy.ps1
```
ExecutionPolicy Bypass here applies only to the child process; inspect scripts first and follow organizational policy. If a port is occupied the script reports the PID and exits; inspect Get-Process -Id <PID> and stop only the verified owner. No automatic process termination. Caddy creates a local CA; if trust installation fails, run `caddy trust` in an elevated console while the local proxy is running, using the same Caddy configuration/storage account. Verify the CA fingerprint and trust only your own CA. Never bypass browser certificate warnings. Caddy may also open an HTTP redirect listener; keep firewall inbound closed during local testing. Open https://localhost:8443 (not 127.0.0.1:4000). Local startup overrides PORT, origin and cookie security only in its child process; .env remains unchanged.

In a fourth console:
```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\uat-smoke.ps1 -Web https://localhost:8443
```
Verify browser login/logout, existing student progress, admin analytics/CSV, examinations, AI tutor, speech/microphone, and student denial on admin endpoints. In DevTools verify JS/CSS 200 with correct MIME, session cookie Secure/HttpOnly/SameSite=Strict, and no console errors. Check logout invalidates session. No manual UAT is claimed by this package.

## 3. Public deployment (only after UAT)
Stop local API and Caddy. Set .env GALA_PUBLIC_ORIGIN=https://academy.blondelseumo.com and COOKIE_SECURE=true, PORT=4000. Ensure DNS resolves to the intended public endpoint and valid TLS can be issued; do not expose API, PostgreSQL, speech or Ollama ports. Run start-production.ps1 instead of local script. In separate console set `$env:GALA_PUBLIC_ORIGIN='https://academy.blondelseumo.com'` and run `caddy run --config deploy/Caddyfile --adapter caddyfile`. Public proxy must overwrite forwarded headers; backend trusts loopback only. Run smoke with -Web https://academy.blondelseumo.com. For development stop production, use COOKIE_SECURE=false in local .env (restore true before public launch), npm run api and npm run dev in separate consoles, with NODE_ENV and GALA_LOCAL_PRODUCTION unset.

## 4. NSSM
After successful UAT, configure GALA-API and GALA-Speech with application powershell.exe, startup directory project root, arguments -NoProfile -File scripts/start-production.ps1 or scripts/start-speech.ps1. Sign scripts or use an approved execution policy. Configure Caddy service separately with its public origin environment variable, persistent certificate storage, and project startup directory. Use dedicated least-privilege accounts, restricted .env and log ACLs, restart delay, log rotation and automatic startup. Test service restart and reboot. No service is installed automatically. See UPGRADE-v0.24.md for backup and restore details.

## 5. Rollback
Stop v0.25 services, overlay the saved v0.24 source/config, remove newly added v0.25 scripts if desired, npm ci and npm run build, then restart v0.24. Database restore is not normally needed because no schema change was made. Never restore over live data without explicit recovery approval.

## Verification limitations
Source checks run in packaging environment; npm dependency installation was unavailable there. Full TypeScript build, npm tests, audit, Windows PowerShell, Caddy and live database/browser tests must be run on target. This is a UAT candidate, not a certified public release.
