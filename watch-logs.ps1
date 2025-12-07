# Script de Surveillance des Logs BunnyHub
# Usage: .\watch-logs.ps1

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "   SURVEILLANCE LOGS BUNNYHUB" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

# Vérifier que le téléphone est connecté
Write-Host "Vérification de la connexion du téléphone..." -ForegroundColor Yellow
$devicesOutput = adb devices 2>&1
if ($devicesOutput -match "R5CT31S8XAP") {
    Write-Host "✓ Téléphone connecté: R5CT31S8XAP" -ForegroundColor Green
} else {
    Write-Host "✗ Téléphone non détecté!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Vérifiez que:" -ForegroundColor Yellow
    Write-Host "  1. Le téléphone est bien branché en USB" -ForegroundColor White
    Write-Host "  2. Le débogage USB est activé" -ForegroundColor White
    Write-Host "  3. Vous avez autorisé cet ordinateur" -ForegroundColor White
    Write-Host ""
    Write-Host "Commande pour vérifier:" -ForegroundColor Cyan
    Write-Host "  adb devices" -ForegroundColor White
    Write-Host ""
    exit 1
}

# Effacer les anciens logs
Write-Host "Effacement des anciens logs..." -ForegroundColor Yellow
adb logcat -c

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   LOGS EN TEMPS RÉEL" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Filtres actifs:" -ForegroundColor Yellow
Write-Host "  • ReactNativeJS (logs JavaScript)" -ForegroundColor White
Write-Host "  • ReactNative (logs natifs)" -ForegroundColor White
Write-Host "  • BunnyHub (logs de l'app)" -ForegroundColor White
Write-Host ""
Write-Host "Appuyez sur Ctrl+C pour arrêter" -ForegroundColor Yellow
Write-Host ""
Write-Host "----------------------------------------" -ForegroundColor Gray

# Lancer la surveillance
adb logcat -v time -s ReactNativeJS:I ReactNative:W BunnyHub:D
