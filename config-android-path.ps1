# Script pour Ajouter Android SDK au PATH Système

Write-Host "========================================" -ForegroundColor Green
Write-Host "   CONFIGURATION PATH ANDROID SDK" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

# Vérifier si on a les droits administrateur
$isAdmin = ([Security.Principal.WindowsPrincipal] [Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)

if (-not $isAdmin) {
    Write-Host "ATTENTION: Ce script nécessite les droits administrateur" -ForegroundColor Yellow
    Write-Host "pour modifier le PATH système de façon permanente." -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Options:" -ForegroundColor Cyan
    Write-Host "1. Relancez PowerShell en tant qu'Administrateur" -ForegroundColor White
    Write-Host "2. Ou ajoutez manuellement au PATH (voir instructions ci-dessous)" -ForegroundColor White
    Write-Host ""
}

# Les chemins à ajouter
$androidPaths = @(
    "C:\Users\GUFO\AppData\Local\Android\Sdk\platform-tools",
    "C:\Users\GUFO\AppData\Local\Android\Sdk\emulator",
    "C:\Users\GUFO\AppData\Local\Android\Sdk\tools",
    "C:\Users\GUFO\AppData\Local\Android\Sdk\tools\bin"
)

# Vérifier que les dossiers existent
Write-Host "Vérification des dossiers Android SDK..." -ForegroundColor Yellow
$allExist = $true
foreach ($path in $androidPaths) {
    if (Test-Path $path) {
        Write-Host "  ✓ $path" -ForegroundColor Green
    } else {
        Write-Host "  ✗ $path (n'existe pas)" -ForegroundColor Red
        $allExist = $false
    }
}
Write-Host ""

if (-not $allExist) {
    Write-Host "ERREUR: Certains dossiers Android SDK n'existent pas !" -ForegroundColor Red
    Write-Host "Vérifiez que Android Studio est bien installé." -ForegroundColor Yellow
    exit 1
}

# Ajouter au PATH de la session actuelle
Write-Host "Ajout au PATH de la session actuelle..." -ForegroundColor Yellow
foreach ($path in $androidPaths) {
    if ($env:Path -notlike "*$path*") {
        $env:Path += ";$path"
        Write-Host "  ✓ Ajouté: $path" -ForegroundColor Green
    } else {
        Write-Host "  ≈ Déjà présent: $path" -ForegroundColor Cyan
    }
}
Write-Host ""

# Test d'ADB
Write-Host "Test d'ADB..." -ForegroundColor Yellow
try {
    $adbVersion = & adb version 2>&1
    Write-Host $adbVersion -ForegroundColor Green
    Write-Host ""
    Write-Host "✓ ADB fonctionne correctement !" -ForegroundColor Green
} catch {
    Write-Host "✗ ADB ne fonctionne pas encore" -ForegroundColor Red
    Write-Host "Fermez et rouvrez PowerShell" -ForegroundColor Yellow
}
Write-Host ""

# Essayer d'ajouter au PATH système (nécessite admin)
if ($isAdmin) {
    Write-Host "Ajout au PATH système (permanent)..." -ForegroundColor Yellow
    try {
        $machinePath = [Environment]::GetEnvironmentVariable("Path", "Machine")
        $pathsToAdd = @()
        
        foreach ($path in $androidPaths) {
            if ($machinePath -notlike "*$path*") {
                $pathsToAdd += $path
            }
        }
        
        if ($pathsToAdd.Count -gt 0) {
            $newPath = $machinePath + ";" + ($pathsToAdd -join ";")
            [Environment]::SetEnvironmentVariable("Path", $newPath, "Machine")
            Write-Host "  ✓ PATH système mis à jour !" -ForegroundColor Green
            Write-Host "  $($pathsToAdd.Count) chemins ajoutés" -ForegroundColor Cyan
        } else {
            Write-Host "  ≈ PATH système déjà à jour" -ForegroundColor Cyan
        }
    } catch {
        Write-Host "  ✗ Erreur lors de la modification du PATH système" -ForegroundColor Red
        Write-Host "  $_" -ForegroundColor Red
    }
} else {
    Write-Host "========================================" -ForegroundColor Yellow
    Write-Host "   INSTRUCTIONS MANUELLES" -ForegroundColor Yellow
    Write-Host "========================================" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Pour ajouter de façon permanente:" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "1. Appuyez sur Windows + R" -ForegroundColor White
    Write-Host "2. Tapez: sysdm.cpl" -ForegroundColor White
    Write-Host "3. Onglet 'Avancé'" -ForegroundColor White
    Write-Host "4. Bouton 'Variables d'environnement'" -ForegroundColor White
    Write-Host "5. Dans 'Variables système', trouvez 'Path'" -ForegroundColor White
    Write-Host "6. Cliquez 'Modifier'" -ForegroundColor White
    Write-Host "7. Cliquez 'Nouveau' pour chaque chemin:" -ForegroundColor White
    Write-Host ""
    foreach ($path in $androidPaths) {
        Write-Host "   $path" -ForegroundColor Green
    }
    Write-Host ""
    Write-Host "8. Cliquez OK partout" -ForegroundColor White
    Write-Host "9. Fermez et rouvrez PowerShell" -ForegroundColor White
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "   CONFIGURATION TERMINÉE" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Pour tester:" -ForegroundColor Cyan
Write-Host "  adb devices" -ForegroundColor White
Write-Host ""
Write-Host "Pour lancer l'app:" -ForegroundColor Cyan
Write-Host "  cd c:\Users\GUFO\bunnyapp\BunnyHub" -ForegroundColor White
Write-Host "  npm run android" -ForegroundColor White
Write-Host ""
