# Script de Démarrage Rapide BunnyHub
# Ce script configure l'environnement et lance le monitoring

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "   BUNNYHUB - DÉMARRAGE RAPIDE" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

# 1. Configurer le PATH pour ADB
Write-Host "[1/3] Configuration de l'environnement..." -ForegroundColor Yellow

$androidPaths = @(
    "C:\platform-tools",
    "C:\Users\GUFO\AppData\Local\Android\Sdk\platform-tools",
    "C:\Users\GUFO\AppData\Local\Android\Sdk\emulator",
    "C:\Users\GUFO\AppData\Local\Android\Sdk\tools",
    "C:\Users\GUFO\AppData\Local\Android\Sdk\tools\bin"
)

foreach ($path in $androidPaths) {
    if (Test-Path $path) {
        if ($env:Path -notlike "*$path*") {
            $env:Path += ";$path"
        }
    }
}

# Vérifier ADB
try {
    $adbVersion = adb version 2>&1
    if ($adbVersion -match "Android Debug Bridge") {
        Write-Host "  ✓ ADB configuré" -ForegroundColor Green
    }
} catch {
    Write-Host "  ✗ Impossible de trouver ADB" -ForegroundColor Red
    Write-Host ""
    Write-Host "Solutions:" -ForegroundColor Yellow
    Write-Host "  1. Vérifiez que ADB est installé" -ForegroundColor White
    Write-Host "  2. Consultez INSTALLER-ADB.md" -ForegroundColor White
    exit 1
}

# 2. Vérifier la connexion du téléphone
Write-Host "[2/3] Vérification du téléphone..." -ForegroundColor Yellow
$devicesOutput = adb devices 2>&1
if ($devicesOutput -match "device$") {
    $deviceId = ($devicesOutput -split "`n" | Select-String "device$" | Select-Object -First 1) -replace '\s+device.*', ''
    Write-Host "  ✓ Téléphone connecté: $deviceId" -ForegroundColor Green
} else {
    Write-Host "  ⚠ Aucun téléphone détecté" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Assurez-vous que:" -ForegroundColor Yellow
    Write-Host "  1. Le téléphone est branché en USB" -ForegroundColor White
    Write-Host "  2. Le débogage USB est activé" -ForegroundColor White
    Write-Host "  3. Vous avez autorisé cet ordinateur" -ForegroundColor White
    Write-Host ""
    Write-Host "Continuer quand même ? (O/N)" -ForegroundColor Yellow
    $response = Read-Host
    if ($response -ne "O" -and $response -ne "o") {
        exit 0
    }
}

# 3. Vérifier l'installation de l'app
Write-Host "[3/3] Vérification de l'application..." -ForegroundColor Yellow
$packages = adb shell pm list packages 2>&1
if ($packages -match "com.bunnyhub") {
    Write-Host "  ✓ BunnyHub installé" -ForegroundColor Green
} else {
    Write-Host "  ⚠ BunnyHub n'est pas installé" -ForegroundColor Yellow
    Write-Host "  → Exécutez: npm run android" -ForegroundColor Cyan
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "   ENVIRONNEMENT PRÊT" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

# Menu principal
Write-Host "Que voulez-vous faire ?" -ForegroundColor Cyan
Write-Host ""
Write-Host "  1. 🚀 Lancer l'application" -ForegroundColor White
Write-Host "  2. 📊 Surveiller les logs" -ForegroundColor White
Write-Host "  3. 🔴 Voir uniquement les erreurs" -ForegroundColor White
Write-Host "  4. 💾 Exporter les logs" -ForegroundColor White
Write-Host "  5. 🎛️ Menu complet (monitoring)" -ForegroundColor White
Write-Host "  6. 📚 Ouvrir la documentation" -ForegroundColor White
Write-Host "  7. ❌ Quitter" -ForegroundColor White
Write-Host ""

$choice = Read-Host "Votre choix (1-7)"

switch ($choice) {
    "1" {
        Write-Host ""
        Write-Host "Lancement de BunnyHub..." -ForegroundColor Green
        Write-Host "Cela peut prendre 30-60 secondes..." -ForegroundColor Yellow
        Write-Host ""
        npm run android
    }
    "2" {
        Write-Host ""
        if (Test-Path ".\watch-logs.ps1") {
            & ".\watch-logs.ps1"
        } else {
            Write-Host "Surveillance des logs..." -ForegroundColor Green
            adb logcat -c
            adb logcat -v time -s ReactNativeJS:I ReactNative:W BunnyHub:D
        }
    }
    "3" {
        Write-Host ""
        if (Test-Path ".\watch-errors.ps1") {
            & ".\watch-errors.ps1"
        } else {
            Write-Host "Surveillance des erreurs..." -ForegroundColor Red
            adb logcat -c
            adb logcat -v time *:E
        }
    }
    "4" {
        Write-Host ""
        if (Test-Path ".\export-logs.ps1") {
            & ".\export-logs.ps1"
        } else {
            $timestamp = Get-Date -Format "yyyy-MM-dd-HHmmss"
            $filename = "logs-bunnyhub-$timestamp.txt"
            Write-Host "Export vers: $filename" -ForegroundColor Green
            adb logcat -d > $filename
            Write-Host "✓ Export terminé!" -ForegroundColor Green
        }
    }
    "5" {
        Write-Host ""
        if (Test-Path ".\monitor.ps1") {
            & ".\monitor.ps1"
        } else {
            Write-Host "Script monitor.ps1 non trouvé" -ForegroundColor Red
        }
    }
    "6" {
        Write-Host ""
        Write-Host "Ouverture de la documentation..." -ForegroundColor Green
        if (Test-Path ".\DOCS\README.md") {
            code ".\DOCS\README.md"
        } elseif (Test-Path ".\README.md") {
            code ".\README.md"
        } else {
            Write-Host "Documentation non trouvée" -ForegroundColor Red
        }
    }
    "7" {
        Write-Host ""
        Write-Host "Au revoir ! 🐰" -ForegroundColor Green
        exit 0
    }
    default {
        Write-Host ""
        Write-Host "Choix invalide" -ForegroundColor Red
    }
}
