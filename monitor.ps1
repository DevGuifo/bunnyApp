# Script de Monitoring Complet BunnyHub
# Usage: .\monitor.ps1

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "   MONITORING COMPLET BUNNYHUB" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

# 1. Vérifier ADB
Write-Host "[1/4] Vérification d'ADB..." -ForegroundColor Yellow
try {
    $adbVersion = adb version 2>&1
    if ($adbVersion -match "Android Debug Bridge") {
        Write-Host "  ✓ ADB installé" -ForegroundColor Green
    } else {
        throw "ADB non trouvé"
    }
} catch {
    Write-Host "  ✗ ADB non installé ou non dans PATH" -ForegroundColor Red
    exit 1
}

# 2. Vérifier la connexion du téléphone
Write-Host "[2/4] Vérification de la connexion du téléphone..." -ForegroundColor Yellow
$devicesOutput = adb devices 2>&1
if ($devicesOutput -match "R5CT31S8XAP") {
    Write-Host "  ✓ Téléphone connecté: R5CT31S8XAP" -ForegroundColor Green
    
    # Obtenir le modèle du téléphone
    $model = adb shell getprop ro.product.model 2>&1
    Write-Host "  ℹ Modèle: $model" -ForegroundColor Cyan
} else {
    Write-Host "  ✗ Téléphone non détecté!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Solutions:" -ForegroundColor Yellow
    Write-Host "  1. Branchez le téléphone en USB" -ForegroundColor White
    Write-Host "  2. Activez le débogage USB" -ForegroundColor White
    Write-Host "  3. Autorisez cet ordinateur" -ForegroundColor White
    Write-Host "  4. Exécutez: adb devices" -ForegroundColor White
    exit 1
}

# 3. Vérifier si l'app est installée
Write-Host "[3/4] Vérification de l'installation de BunnyHub..." -ForegroundColor Yellow
$packages = adb shell pm list packages 2>&1
if ($packages -match "com.bunnyhub") {
    Write-Host "  ✓ BunnyHub installé" -ForegroundColor Green
    
    # Obtenir la version de l'app
    $versionCode = adb shell dumpsys package com.bunnyhub | Select-String "versionCode" | Select-Object -First 1
    Write-Host "  ℹ $versionCode" -ForegroundColor Cyan
} else {
    Write-Host "  ⚠ BunnyHub n'est pas installé" -ForegroundColor Yellow
    Write-Host "  → Exécutez: npm run android" -ForegroundColor Cyan
    exit 1
}

# 4. Vérifier si l'app est en cours d'exécution
Write-Host "[4/4] Vérification de l'état de l'application..." -ForegroundColor Yellow
$processes = adb shell ps | Select-String "com.bunnyhub"
if ($processes) {
    Write-Host "  ✓ BunnyHub en cours d'exécution" -ForegroundColor Green
} else {
    Write-Host "  ⚠ BunnyHub n'est pas en cours d'exécution" -ForegroundColor Yellow
    Write-Host "  → Ouvrez l'app sur votre téléphone" -ForegroundColor Cyan
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "   ÉTAT DU SYSTÈME" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

# Statistiques système
$battery = adb shell dumpsys battery | Select-String "level"
$memory = adb shell dumpsys meminfo com.bunnyhub | Select-String "TOTAL" | Select-Object -First 1

Write-Host "Batterie:" -ForegroundColor Cyan
Write-Host "  $battery" -ForegroundColor White

if ($memory) {
    Write-Host ""
    Write-Host "Mémoire utilisée par BunnyHub:" -ForegroundColor Cyan
    Write-Host "  $memory" -ForegroundColor White
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   OPTIONS DE MONITORING" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Que voulez-vous faire ?" -ForegroundColor Yellow
Write-Host ""
Write-Host "  1. Surveiller tous les logs" -ForegroundColor White
Write-Host "  2. Surveiller uniquement les erreurs" -ForegroundColor White
Write-Host "  3. Exporter les logs dans un fichier" -ForegroundColor White
Write-Host "  4. Effacer les logs" -ForegroundColor White
Write-Host "  5. Quitter" -ForegroundColor White
Write-Host ""

$choice = Read-Host "Votre choix (1-5)"

switch ($choice) {
    "1" {
        Write-Host ""
        Write-Host "Lancement de la surveillance complète..." -ForegroundColor Green
        Write-Host "Appuyez sur Ctrl+C pour arrêter" -ForegroundColor Yellow
        Write-Host ""
        adb logcat -c
        adb logcat -v time -s ReactNativeJS:I ReactNative:W BunnyHub:D
    }
    "2" {
        Write-Host ""
        Write-Host "Lancement de la surveillance des erreurs..." -ForegroundColor Red
        Write-Host "Appuyez sur Ctrl+C pour arrêter" -ForegroundColor Yellow
        Write-Host ""
        adb logcat -c
        adb logcat -v time *:E
    }
    "3" {
        $timestamp = Get-Date -Format "yyyy-MM-dd-HHmmss"
        $filename = "logs-bunnyhub-$timestamp.txt"
        Write-Host ""
        Write-Host "Export des logs vers: $filename" -ForegroundColor Green
        adb logcat -d -v time > $filename
        Write-Host "✓ Export terminé!" -ForegroundColor Green
        Write-Host "Fichier: $PWD\$filename" -ForegroundColor Cyan
    }
    "4" {
        Write-Host ""
        Write-Host "Effacement des logs..." -ForegroundColor Yellow
        adb logcat -c
        Write-Host "✓ Logs effacés!" -ForegroundColor Green
    }
    "5" {
        Write-Host ""
        Write-Host "Au revoir !" -ForegroundColor Green
        exit 0
    }
    default {
        Write-Host ""
        Write-Host "Choix invalide" -ForegroundColor Red
        exit 1
    }
}
