# Script pour lancer l'application BunnyHub sur Android

Write-Host "========================================" -ForegroundColor Green
Write-Host "   LANCEMENT DE BUNNYHUB" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

# Vérifier que nous sommes dans le bon dossier
if (!(Test-Path "package.json")) {
    Write-Host "ERREUR : Ce script doit être exécuté depuis le dossier BunnyHub" -ForegroundColor Red
    exit 1
}

Write-Host "1. Vérification du téléphone Android..." -ForegroundColor Yellow

# Tenter de détecter le téléphone (si adb est installé)
try {
    $devices = adb devices 2>$null
    if ($devices -match "device$") {
        Write-Host "   ✓ Téléphone détecté !" -ForegroundColor Green
    } else {
        Write-Host "   ⚠ Téléphone non détecté ou adb non installé" -ForegroundColor Yellow
        Write-Host "   L'application tentera quand même de se lancer..." -ForegroundColor Yellow
    }
} catch {
    Write-Host "   ⚠ Impossible de vérifier (adb non trouvé)" -ForegroundColor Yellow
    Write-Host "   L'application tentera quand même de se lancer..." -ForegroundColor Yellow
}

Write-Host ""
Write-Host "2. Nettoyage du cache Metro..." -ForegroundColor Yellow
npm start -- --reset-cache &

Start-Sleep -Seconds 3

Write-Host ""
Write-Host "3. Compilation et installation sur le téléphone..." -ForegroundColor Yellow
Write-Host "   ⏰ PATIENCE : Cela peut prendre 5-10 minutes la première fois !" -ForegroundColor Cyan
Write-Host ""

npx react-native run-android

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "   TERMINÉ !" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Si l'application s'est lancée avec succès :" -ForegroundColor Cyan
Write-Host "- Vous devriez voir BunnyHub sur votre téléphone" -ForegroundColor White
Write-Host "- L'écran Dashboard devrait s'afficher" -ForegroundColor White
Write-Host "- 5 lapins de démonstration sont déjà créés" -ForegroundColor White
Write-Host ""
Write-Host "Pour recharger l'app après modifications :" -ForegroundColor Cyan
Write-Host "- Secouez le téléphone pour ouvrir le menu" -ForegroundColor White
Write-Host "- Appuyez sur 'Reload' ou touche R deux fois" -ForegroundColor White
Write-Host ""
