<<<<<<< HEAD
Write-Host "Starting local server for birthday website..." -ForegroundColor Green
Write-Host ""
Write-Host "Open your browser and go to: http://localhost:8000" -ForegroundColor Yellow
Write-Host ""
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Cyan
Write-Host ""

try {
    python -m http.server 8000
} catch {
    Write-Host "Python not found. Trying alternative..." -ForegroundColor Yellow
    try {
        python3 -m http.server 8000
    } catch {
        Write-Host "No Python found. Please install Python or use a different method." -ForegroundColor Red
        Write-Host "You can also open the website directly, but the gallery will use fallback mode." -ForegroundColor Yellow
        pause
    }
}
=======
Write-Host "Starting local server for birthday website..." -ForegroundColor Green
Write-Host ""
Write-Host "Open your browser and go to: http://localhost:8000" -ForegroundColor Yellow
Write-Host ""
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Cyan
Write-Host ""

try {
    python -m http.server 8000
} catch {
    Write-Host "Python not found. Trying alternative..." -ForegroundColor Yellow
    try {
        python3 -m http.server 8000
    } catch {
        Write-Host "No Python found. Please install Python or use a different method." -ForegroundColor Red
        Write-Host "You can also open the website directly, but the gallery will use fallback mode." -ForegroundColor Yellow
        pause
    }
}
>>>>>>> 52e75210b4543d40ba5e29ec80143ba00d36a359
