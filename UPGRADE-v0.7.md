# GALA v0.7 — local upgrade
Stop both running npm processes. Back up the project and use pgAdmin Backup on gala (custom format). Extract this source over a COPY of v0.6, preserving your actual .env (not included). Do not delete the database or reseed it for this upgrade.

From PowerShell in the project directory:

    npm install
    npm run db:migrate
    npm test
    npm run build

Create the first administrator (use your own email and a unique password of 12+ characters):

    $env:GALA_ADMIN_EMAIL = 'admin@example.com'
    $secret = Read-Host 'Administrator password' -AsSecureString
    $env:GALA_ADMIN_PASSWORD = [System.Net.NetworkCredential]::new('', $secret).Password
    npm run admin:create
    Remove-Item Env:GALA_ADMIN_PASSWORD, Env:GALA_ADMIN_EMAIL

Run `npm run api` and `npm run dev` in separate project-directory terminals. Open http://localhost:5173. Register a student, or sign in as administrator. To preserve v0.6 progress, register the intended student but do not change any learning settings yet; sign out, sign in as admin and link the unassigned legacy profile to that account. The migration refuses to overwrite existing account progress. Sign in again as student and verify. Old browser-only progress can be imported from an exported JSON backup via Settings.

Validation: verify 204 lessons, login/logout, password change (requires login again), two independent students, suspension, legacy linking, restart persistence, and rejection of unauthenticated /api/profile and student access to /api/admin/users. Old /api/profiles/:id endpoints are removed. Keep the original backup until validation is complete.

Local development only: no email recovery, curriculum editing, admin password reset or production deployment included. HTTP cookies are intended for loopback; HTTPS deployment needs COOKIE_SECURE=true, revised origin configuration, stronger rate limiting, security review and operational monitoring. Progress is client-reported, not suitable for high-stakes certification. Do not use exposed example credentials; rotate any database password shared in screenshots. Database URL special characters must be percent-encoded. Account progress is not silently cached in shared browser storage; export progress if a save fails. Avoid simultaneous editing of one account in multiple tabs. Legacy migration should be performed while the target student is signed out.
