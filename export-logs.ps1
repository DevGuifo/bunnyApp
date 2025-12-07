# Script d'Export des Logs BunnyHub
# Usage: .\export-logs.ps1

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "   EXPORT DES LOGS BUNNYHUB" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

# Vérifier que le téléphone est connecté
$devicesOutput = adb devices 2>&1
if ($devicesOutput -notmatch "R5CT31S8XAP") {
    Write-Host "✗ Téléphone non détecté!" -ForegroundColor Red
    Write-Host "Branchez votre téléphone et réessayez." -ForegroundColor Yellow
    exit 1
}

# Créer le nom de fichier avec timestamp
$timestamp = Get-Date -Format "yyyy-MM-dd-HHmmss"
$filename = "logs-bunnyhub-$timestamp.txt"

Write-Host "Export en cours..." -ForegroundColor Yellow
Write-Host ""

# Exporter tous les logs filtrés
adb logcat -d -v time -s ReactNativeJS ReactNative BunnyHub > $filename

# Compter le nombre de lignes
$lineCount = (Get-Content $filename).Count

Write-Host "========================================" -ForegroundColor Green
Write-Host "✓ Export réussi!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Fichier:" -ForegroundColor Cyan
Write-Host "  $filename" -ForegroundColor White
Write-Host ""
Write-Host "Lignes exportées:" -ForegroundColor Cyan
Write-Host "  $lineCount" -ForegroundColor White
Write-Host ""
Write-Host "Emplacement:" -ForegroundColor Cyan
Write-Host "  $PWD\$filename" -ForegroundColor White
Write-Host ""

# Proposer d'ouvrir le fichier
Write-Host "Voulez-vous ouvrir le fichier ? (O/N)" -ForegroundColor Yellow
$response = Read-Host

if ($response -eq "O" -or $response -eq "o") {
    notepad $filename
}
