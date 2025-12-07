# Script de Surveillance des Erreurs BunnyHub
# Usage: .\watch-errors.ps1

Write-Host ""
Write-Host "========================================" -ForegroundColor Red
Write-Host "   SURVEILLANCE DES ERREURS UNIQUEMENT" -ForegroundColor Red
Write-Host "========================================" -ForegroundColor Red
Write-Host ""

# Vérifier que le téléphone est connecté
Write-Host "Vérification de la connexion du téléphone..." -ForegroundColor Yellow
$devicesOutput = adb devices 2>&1
if ($devicesOutput -match "R5CT31S8XAP") {
    Write-Host "✓ Téléphone connecté: R5CT31S8XAP" -ForegroundColor Green
} else {
    Write-Host "✗ Téléphone non détecté!" -ForegroundColor Red
    exit 1
}

# Effacer les anciens logs
Write-Host "Effacement des anciens logs..." -ForegroundColor Yellow
adb logcat -c

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   ERREURS EN TEMPS RÉEL" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Filtres actifs:" -ForegroundColor Yellow
Write-Host "  • Niveau: ERROR et FATAL uniquement" -ForegroundColor White
Write-Host "  • Source: Tous les composants" -ForegroundColor White
Write-Host ""
Write-Host "Si aucune erreur n'apparaît, tout va bien ! ✓" -ForegroundColor Green
Write-Host ""
Write-Host "Appuyez sur Ctrl+C pour arrêter" -ForegroundColor Yellow
Write-Host ""
Write-Host "----------------------------------------" -ForegroundColor Gray

# Lancer la surveillance (erreurs uniquement)
adb logcat -v time *:E
