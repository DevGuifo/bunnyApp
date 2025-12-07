# Script d'Installation ADB pour BunnyHub

Write-Host "========================================" -ForegroundColor Green
Write-Host "   INSTALLATION ADB" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

# Vérifier si ADB existe déjà
Write-Host "1. Vérification d'ADB existant..." -ForegroundColor Yellow
try {
    $adbTest = Get-Command adb -ErrorAction SilentlyContinue
    if ($adbTest) {
        Write-Host "   ADB est déjà installé !" -ForegroundColor Green
        adb version
        exit 0
    }
} catch {}

Write-Host "   ADB non trouvé, installation en cours..." -ForegroundColor Yellow
Write-Host ""

# Créer le dossier si nécessaire
Write-Host "2. Préparation du dossier d'installation..." -ForegroundColor Yellow
if (!(Test-Path "C:\platform-tools")) {
    New-Item -ItemType Directory -Path "C:\platform-tools" -Force | Out-Null
}

# Télécharger ADB
Write-Host "3. Téléchargement d'ADB (environ 10 MB)..." -ForegroundColor Yellow
$url = "https://dl.google.com/android/repository/platform-tools-latest-windows.zip"
$zipPath = "$env:TEMP\platform-tools.zip"

try {
    Invoke-WebRequest -Uri $url -OutFile $zipPath -UseBasicParsing
    Write-Host "   Téléchargement terminé !" -ForegroundColor Green
} catch {
    Write-Host "   ERREUR lors du téléchargement !" -ForegroundColor Red
    Write-Host "   Téléchargez manuellement depuis: $url" -ForegroundColor Yellow
    exit 1
}

# Extraire
Write-Host "4. Extraction des fichiers..." -ForegroundColor Yellow
try {
    Expand-Archive -Path $zipPath -DestinationPath "C:\" -Force
    Write-Host "   Extraction terminée !" -ForegroundColor Green
} catch {
    Write-Host "   ERREUR lors de l'extraction !" -ForegroundColor Red
    exit 1
}

# Nettoyer
Remove-Item $zipPath -Force -ErrorAction SilentlyContinue

# Ajouter au PATH permanent
Write-Host "5. Configuration du PATH système..." -ForegroundColor Yellow
try {
    $oldPath = [Environment]::GetEnvironmentVariable("Path", "Machine")
    if ($oldPath -notlike "*C:\platform-tools*") {
        $newPath = $oldPath + ";C:\platform-tools"
        [Environment]::SetEnvironmentVariable("Path", $newPath, "Machine")
        Write-Host "   PATH mis à jour !" -ForegroundColor Green
    } else {
        Write-Host "   PATH déjà configuré !" -ForegroundColor Green
    }
} catch {
    Write-Host "   AVERTISSEMENT: Impossible de modifier le PATH système" -ForegroundColor Yellow
    Write-Host "   Vous devrez l'ajouter manuellement" -ForegroundColor Yellow
}

# Mettre à jour pour la session actuelle
$env:Path += ";C:\platform-tools"

Write-Host ""
Write-Host "6. Test d'ADB..." -ForegroundColor Yellow
try {
    & "C:\platform-tools\adb.exe" version | Out-Host
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Green
    Write-Host "   ADB INSTALLÉ AVEC SUCCÈS !" -ForegroundColor Green
    Write-Host "========================================" -ForegroundColor Green
    Write-Host ""
    Write-Host "IMPORTANT:" -ForegroundColor Cyan
    Write-Host "- Fermez et rouvrez PowerShell pour que le PATH soit actif" -ForegroundColor White
    Write-Host "- Ou utilisez: C:\platform-tools\adb.exe au lieu de adb" -ForegroundColor White
    Write-Host ""
    Write-Host "Pour tester votre téléphone:" -ForegroundColor Cyan
    Write-Host "1. Branchez votre téléphone en USB" -ForegroundColor White
    Write-Host "2. Activez le Débogage USB" -ForegroundColor White
    Write-Host "3. Tapez: adb devices" -ForegroundColor White
    Write-Host ""
} catch {
    Write-Host "   ERREUR lors du test d'ADB !" -ForegroundColor Red
    Write-Host "   Le fichier est peut-être corrompu" -ForegroundColor Yellow
    exit 1
}
