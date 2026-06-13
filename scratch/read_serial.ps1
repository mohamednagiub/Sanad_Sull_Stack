$port = New-Object System.IO.Ports.SerialPort COM8, 115200, None, 8, one
try {
    # Open port and toggle DTR/RTS to reset the ESP32
    $port.DtrEnable = $false
    $port.RtsEnable = $false
    $port.Open()
    
    # Reset sequence for ESP32
    $port.DtrEnable = $true
    $port.RtsEnable = $true
    Start-Sleep -Milliseconds 200
    $port.DtrEnable = $false
    $port.RtsEnable = $false
    
    Write-Host "Reset signal sent. Reading boot logs for 15 seconds..."
    for ($i = 0; $i -lt 150; $i++) {
        if ($port.BytesToRead -gt 0) {
            Write-Host $port.ReadExisting() -NoNewline
        }
        Start-Sleep -Milliseconds 100
    }
} catch {
    Write-Host "Error reading COM8: $_"
} finally {
    if ($port.IsOpen) {
        $port.Close()
        Write-Host "`nClosed COM8."
    }
}
