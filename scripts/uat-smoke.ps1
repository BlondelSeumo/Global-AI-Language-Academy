param([string]$Api='http://127.0.0.1:4000',[string]$Speech='http://127.0.0.1:8001',[string]$Web='http://localhost:5173')
$ErrorActionPreference='Stop'
$failed=0
function Check($name,[scriptblock]$test){try{if(-not (& $test)){throw 'Unexpected response'};Write-Host "PASS $name" -ForegroundColor Green}catch{$script:failed++;Write-Host "FAIL $name : $_" -ForegroundColor Red}}
Check 'API and PostgreSQL v0.25' {$r=Invoke-RestMethod "$Api/api/health" -TimeoutSec 10; $r.status -eq 'ok' -and $r.database -eq 'postgresql' -and $r.version -eq '0.25'}
Check 'Speech v0.25' {$r=Invoke-RestMethod "$Speech/health" -TimeoutSec 10; $r.ready -eq $true -and $r.version -eq '0.25'}
Check 'Catalog' {$r=Invoke-RestMethod "$Api/api/catalog" -TimeoutSec 30; $r.languages.Count -ge 12 -and $r.levels.Count -eq 6 -and $r.lessons.Count -gt 0}
Check 'Frontend HTTP' {(Invoke-WebRequest $Web -UseBasicParsing -TimeoutSec 10).StatusCode -eq 200}
if ($Web.StartsWith('https://')) {
 Check 'Production assets and MIME types' {
  $page=Invoke-WebRequest $Web -UseBasicParsing -TimeoutSec 10
  $origin=([uri]$Web).GetLeftPart([System.UriPartial]::Authority)
  $assets=[regex]::Matches($page.Content,'(?:src|href)="([^" ]+\.(?:js|css))"')
  if($assets.Count -lt 2){return $false}
  foreach($asset in $assets){
   $url=[uri]::new([uri]($Web.TrimEnd('/')+'/'),$asset.Groups[1].Value)
   $r=Invoke-WebRequest $url -Headers @{Origin=$origin} -UseBasicParsing -TimeoutSec 10
   $mime=$r.Headers['Content-Type']
   if($r.StatusCode -ne 200 -or ($url.AbsolutePath.EndsWith('.js') -and $mime -notmatch 'javascript') -or ($url.AbsolutePath.EndsWith('.css') -and $mime -notmatch 'text/css')){return $false}
  };return $true
 }
 Check 'HTTPS security headers' {$r=Invoke-WebRequest $Web -UseBasicParsing -TimeoutSec 10; $r.Headers['Content-Security-Policy'] -and $r.Headers['Strict-Transport-Security']}
 Check 'Trusted origin API' {$r=Invoke-RestMethod "$($Web.TrimEnd('/'))/api/health" -Headers @{Origin=([uri]$Web).GetLeftPart([System.UriPartial]::Authority)}; $r.version -eq '0.25'}
 Check 'Untrusted origin write rejected' {try{Invoke-RestMethod "$($Web.TrimEnd('/'))/api/auth/logout" -Method Post -Headers @{Origin='https://example.invalid'} -TimeoutSec 10 | Out-Null;$false}catch{if($_.Exception.Response){[int]$_.Exception.Response.StatusCode -eq 403}else{$false}}}
}
Check 'Unauthenticated profile rejected' {try{Invoke-RestMethod "$Api/api/profile" -TimeoutSec 10 | Out-Null; $false}catch{if($_.Exception.Response){[int]$_.Exception.Response.StatusCode -eq 401}else{$false}}}
Check 'Foreign origin rejected' {try{Invoke-RestMethod "$Api/api/health" -Headers @{Origin='https://example.invalid'} -TimeoutSec 10 | Out-Null;$false}catch{if($_.Exception.Response){[int]$_.Exception.Response.StatusCode -eq 403}else{$false}}}
Check 'Unauthenticated analytics rejected' {try{Invoke-RestMethod "$Api/api/admin/analytics" -TimeoutSec 10 | Out-Null; $false}catch{if($_.Exception.Response){[int]$_.Exception.Response.StatusCode -eq 401}else{$false}}}
if($failed){throw "$failed smoke checks failed"};Write-Host 'All smoke checks passed. Complete manual UAT separately.'
