$start = Get-Date
$res = Invoke-RestMethod -Uri "http://192.168.1.38/data" -TimeoutSec 10
$elapsed = (Get-Date) - $start
Write-Host "Response time: $([Math]::Round($elapsed.TotalMilliseconds))ms --- hr=$($res.hr) spo2=$($res.spo2)"
