function Assert-FreePort([int]$Port) {
    $listeners = @(Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue)
    if ($listeners.Count) {
        $listeners | Select-Object LocalAddress,LocalPort,OwningProcess | Out-Host
        throw "Port $Port is occupied. Stop the verified owning service or console first."
    }
}
