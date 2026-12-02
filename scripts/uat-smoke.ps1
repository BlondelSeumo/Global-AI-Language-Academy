param([string]$Api='http://127.0.0.1:4000',[string]$Speech='http://127.0.0.1:8001',[string]$Web='http://localhost:5173')
$ErrorActionPreference='Stop'
$failed=0
function Check($name,[scriptblock]$test){try{if(-not (& $test)){throw 'Unexpected response'};Write-Host "PASS $name" -ForegroundColor Green}catch{$script:failed++;Write-Host "FAIL $name : $_" -ForegroundColor Red}}
Check 'API and PostgreSQL v0.23' {$r=Invoke-RestMethod "$Api/api/health" -TimeoutSec 10; $r.status -eq 'ok' -and $r.database -eq 'postgresql' -and $r.version -eq '0.23'}
Check 'Speech v0.23' {$r=Invoke-RestMethod "$Speech/health" -TimeoutSec 10; $r.ready -eq $true -and $r.version -eq '0.23'}
Check 'Catalog' {$r=Invoke-RestMethod "$Api/api/catalog" -TimeoutSec 30; $r.languages.Count -ge 12 -and $r.levels.Count -eq 6 -and $r.lessons.Count -gt 0}
Check 'Frontend HTTP' {(Invoke-WebRequest $Web -UseBasicParsing -TimeoutSec 10).StatusCode -eq 200}
Check 'Unauthenticated profile rejected' {try{Invoke-RestMethod "$Api/api/profile" -TimeoutSec 10 | Out-Null; $false}catch{if($_.Exception.Response){[int]$_.Exception.Response.StatusCode -eq 401}else{$false}}}
Check 'Foreign origin rejected' {try{Invoke-RestMethod "$Api/api/health" -Headers @{Origin='https://example.invalid'} -TimeoutSec 10 | Out-Null;$false}catch{if($_.Exception.Response){[int]$_.Exception.Response.StatusCode -eq 403}else{$false}}}
Check 'Unauthenticated analytics rejected' {try{Invoke-RestMethod "$Api/api/admin/analytics" -TimeoutSec 10 | Out-Null; $false}catch{if($_.Exception.Response){[int]$_.Exception.Response.StatusCode -eq 401}else{$false}}}
if($failed){throw "$failed smoke checks failed"};Write-Host 'All smoke checks passed. Complete manual UAT separately.'
