# 🚀 COMMANDES UTILES - BUNNYHUB

## 📱 LANCER L'APPLICATION

### Méthode 1 : Script Automatique (Recommandé)
```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub
.\run-android.ps1
```

### Méthode 2 : Commande Manuelle
```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub
npx react-native run-android
```

### Méthode 3 : Séparer Metro et Build
```powershell
# Terminal 1 : Démarrer Metro
cd c:\Users\GUFO\bunnyapp\BunnyHub
npm start

# Terminal 2 : Builder et installer
cd c:\Users\GUFO\bunnyapp\BunnyHub
npx react-native run-android
```

---

## 🔧 COMMANDES DE DÉPANNAGE

### Vérifier le Téléphone
```powershell
adb devices
```

### Nettoyer le Cache Metro
```powershell
npm start -- --reset-cache
```

### Nettoyer le Build Android
```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub\android
.\gradlew clean
cd ..
```

### Réinstaller les Node Modules
```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub
Remove-Item -Recurse -Force node_modules
npm install --legacy-peer-deps
```

### Tuer tous les Processus Node
```powershell
Get-Process -Name *node* | Stop-Process -Force
```

### Build Release (APK)
```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub\android
.\gradlew assembleRelease
# APK dans : android\app\build\outputs\apk\release\app-release.apk
```

---

## 📦 INSTALLATION DE DÉPENDANCES

### Ajouter une Nouvelle Bibliothèque
```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub
npm install nom-du-package --legacy-peer-deps
```

### Lier les Dépendances Natives (si nécessaire)
```powershell
npx react-native link nom-du-package
```

---

## 🐛 DÉBOGAGE

### Voir les Logs en Temps Réel
```powershell
# Logs Android
adb logcat *:S ReactNative:V ReactNativeJS:V

# Logs simplifiés
npx react-native log-android
```

### Ouvrir le Menu Développeur sur le Téléphone
- Secouer le téléphone physiquement
- OU appuyer sur `Ctrl + M` (si émulateur)

### Recharger l'Application
- Menu développeur → "Reload"
- OU appuyer sur `R` deux fois dans le terminal Metro

### Activer le Hot Reload
- Menu développeur → "Enable Fast Refresh"

### Déboguer avec Chrome DevTools
- Menu développeur → "Debug"
- Ouvrir Chrome : `chrome://inspect`

---

## 📊 GESTION DE LA BASE DE DONNÉES

### Voir la Base de Données sur le Téléphone
```powershell
# Extraire la base de données
adb pull /data/data/com.bunnyhub/databases/watermelon.db ./

# Ouvrir avec SQLite Browser (si installé)
# Ou tout autre outil SQLite
```

### Réinitialiser la Base de Données
```powershell
# Désinstaller l'app (efface les données)
adb uninstall com.bunnyhub

# Réinstaller
npx react-native run-android
```

---

## 🧪 TESTS

### Lancer les Tests (si configurés)
```powershell
npm test
```

### Vérifier la Syntaxe
```powershell
npm run lint
```

---

## 📱 GESTION DE L'APPLICATION SUR LE TÉLÉPHONE

### Désinstaller l'Application
```powershell
adb uninstall com.bunnyhub
```

### Installer un APK Manuellement
```powershell
adb install chemin/vers/app.apk
```

### Redémarrer le Serveur ADB
```powershell
adb kill-server
adb start-server
```

### Voir les Apps Installées
```powershell
adb shell pm list packages | Select-String "bunny"
```

---

## 🔍 INFORMATIONS SYSTÈME

### Voir les Détails du Téléphone
```powershell
adb shell getprop ro.build.version.release  # Version Android
adb shell getprop ro.product.model          # Modèle
```

### Voir l'Utilisation de la Mémoire
```powershell
adb shell dumpsys meminfo com.bunnyhub
```

### Voir l'Utilisation CPU
```powershell
adb shell top | Select-String "bunny"
```

---

## 📸 CAPTURES D'ÉCRAN

### Prendre une Capture d'Écran
```powershell
adb shell screencap -p /sdcard/screenshot.png
adb pull /sdcard/screenshot.png ./
```

### Enregistrer l'Écran (Vidéo)
```powershell
# Démarrer l'enregistrement (max 3 minutes)
adb shell screenrecord /sdcard/demo.mp4

# Arrêter avec Ctrl+C
# Récupérer la vidéo
adb pull /sdcard/demo.mp4 ./
```

---

## 🌐 RÉSEAU

### Vérifier la Connexion Réseau
```powershell
# Depuis le téléphone
adb shell ping -c 4 google.com
```

### Port Forwarding (si nécessaire)
```powershell
adb reverse tcp:8081 tcp:8081
```

---

## 📋 SCRIPTS PACKAGE.JSON

Les scripts suivants sont disponibles :

```powershell
npm start                    # Démarrer Metro
npm run android             # Builder et lancer sur Android
npm test                    # Lancer les tests
npm run lint                # Vérifier la syntaxe
```

---

## 🎯 WORKFLOW DE DÉVELOPPEMENT RECOMMANDÉ

### 1. Première Installation
```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub
npm install --legacy-peer-deps
npx react-native run-android
```

### 2. Développement Quotidien
```powershell
# Terminal 1 : Metro
npm start

# Terminal 2 : Build (seulement si changements natifs)
npx react-native run-android

# Sinon : Juste Reload dans l'app
```

### 3. Avant de Commiter
```powershell
npm run lint                # Vérifier
npm test                    # Tester
git add .
git commit -m "message"
```

---

## 🆘 EN CAS DE PROBLÈME

### L'App Ne Se Lance Pas
```powershell
# 1. Nettoyer tout
cd c:\Users\GUFO\bunnyapp\BunnyHub
Remove-Item -Recurse -Force node_modules
Remove-Item -Recurse -Force android\app\build
Remove-Item -Recurse -Force android\.gradle

# 2. Réinstaller
npm install --legacy-peer-deps

# 3. Nettoyer Android
cd android
.\gradlew clean
cd ..

# 4. Relancer
npx react-native run-android
```

### Metro Bundler Bloqué
```powershell
# Tuer Node
Get-Process -Name *node* | Stop-Process -Force

# Nettoyer le cache
npm start -- --reset-cache
```

### Erreur "Command not found"
```powershell
# Ajouter npx devant
npx react-native run-android
# Au lieu de
react-native run-android
```

---

## 💡 ASTUCES UTILES

### Activer le Mode Performance
```powershell
# Dans android/gradle.properties, ajouter :
# org.gradle.daemon=true
# org.gradle.parallel=true
# org.gradle.configureondemand=true
```

### Voir les Variables d'Environnement
```powershell
Get-ChildItem Env: | Where-Object { $_.Name -like "*ANDROID*" -or $_.Name -like "*JAVA*" }
```

### Vérifier les Versions
```powershell
node --version
npm --version
npx react-native --version
```

---

**📚 Gardez ce fichier sous la main pour référence rapide !**

🐰 BunnyHub - Toutes les commandes dont vous avez besoin
