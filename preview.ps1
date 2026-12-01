param(
    [string]$ep = "ep07"
)
$portaOcupada = Get-NetTCPConnection -LocalPort 8000 -State Listen -ErrorAction SilentlyContinue
if (-not $portaOcupada) {
    Start-Process python -ArgumentList "-m http.server 8000" -WorkingDirectory $PWD -WindowStyle Minimized
    Start-Sleep -Milliseconds 700
}
Start-Process "http://localhost:8000/episodios/$ep/cena.html"
Write-Host "Preview aberto em: http://localhost:8000/episodios/$ep/cena.html" -ForegroundColor Green