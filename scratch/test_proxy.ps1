$token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZhMGI1NTVhODMyYTM0YTIwYzg1MjE2MiIsInJvbGUiOiJwYXRpZW50IiwiaWF0IjoxNzgxMTgxNzk1LCJleHAiOjE3ODM3NzM3OTV9.14mVTC3DO8BNYzIWlGpXXIK3iRuvT56pek7ySnb-q_A"
$headers = @{ Authorization = "Bearer $token" }
try {
    $res = Invoke-RestMethod -Uri "http://localhost:5000/api/sensor/live?ip=192.168.1.38" -Headers $headers -TimeoutSec 5
    Write-Host "Success: $res"
} catch {
    Write-Host "Error: $_"
}
