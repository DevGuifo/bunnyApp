# 📊 Guide de Surveillance des Logs - BunnyHub

**Date:** 6 décembre 2025

---

## 🎯 Objectif

Ce guide explique comment **surveiller les logs** de votre application BunnyHub pour détecter et diagnostiquer les **crashes** et **erreurs**.

---

## 📱 Méthodes de Surveillance

### 1️⃣ Logcat (Recommandé) - Logs Android en Temps Réel

**Logcat** est l'outil officiel Android pour afficher tous les logs du système et de votre application.

#### 🟢 Commande de Base

```powershell
adb logcat
```

**Problème:** Affiche TOUS les logs du téléphone (très verbeux !) ❌

---

#### 🟢 Filtrer les Logs de BunnyHub UNIQUEMENT

```powershell
adb logcat -s ReactNativeJS ReactNative BunnyHub
```

**Explication:**
- `-s` = Show only (afficher seulement)
- `ReactNativeJS` = Logs JavaScript de React Native
- `ReactNative` = Logs natifs de React Native
- `BunnyHub` = Logs de votre app

**Exemple de sortie:**
```
12-06 10:30:15.234  2345  2456 I ReactNativeJS: Dashboard chargé avec succès
12-06 10:30:20.567  2345  2456 E ReactNativeJS: Erreur lors du chargement des lapins
```

---

#### 🔴 Filtrer SEULEMENT les Erreurs

```powershell
adb logcat *:E
```

**Légende:**
- `*:E` = Tous les tags (`*`), niveau Error (`E`) uniquement
- Affiche SEULEMENT les erreurs et crashes 🔴

**Niveaux de log:**
- `V` = Verbose (tout)
- `D` = Debug (débogage)
- `I` = Info (informations)
- `W` = Warning (avertissements)
- `E` = Error (erreurs)
- `F` = Fatal (critiques)

---

#### 🟡 Surveiller BunnyHub avec Erreurs + Warnings

```powershell
adb logcat ReactNativeJS:W ReactNative:W BunnyHub:W *:S
```

**Explication:**
- `ReactNativeJS:W` = React Native JS, niveau Warning et plus
- `*:S` = Silence (tout le reste est masqué)

---

### 2️⃣ Metro Bundler - Logs JavaScript

Le **Metro Bundler** (serveur de développement) affiche les logs JavaScript directement dans PowerShell.

#### 🟢 Lancer Metro Manuellement

```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub
npm start
```

**Avantages:**
- ✅ Logs JavaScript **colorés** et **lisibles**
- ✅ Détecte les erreurs de syntaxe
- ✅ Affiche les warnings React Native

**Exemple de sortie:**
```
 LOG  Dashboard chargé avec succès
 WARN  Attention: prop manquante sur Card
 ERROR Error: Failed to fetch rabbits
```

---

### 3️⃣ Fichier de Log Persistant

Enregistrer les logs dans un fichier pour analyse ultérieure.

#### 🟢 Sauvegarder les Logs dans un Fichier

```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub
adb logcat -s ReactNativeJS ReactNative BunnyHub > logs-bunnyhub.txt
```

**Résultat:** Les logs sont enregistrés dans `logs-bunnyhub.txt`

**Pour arrêter:** Appuyez sur `Ctrl + C`

---

#### 🟢 Logs avec Horodatage

```powershell
adb logcat -v time -s ReactNativeJS ReactNative BunnyHub > logs-$(Get-Date -Format "yyyy-MM-dd-HHmm").txt
```

**Résultat:** Fichier `logs-2025-12-06-1030.txt` avec timestamps

---

### 4️⃣ Flipper (Avancé) - Débogueur Visuel

**Flipper** est un outil de Facebook pour déboguer React Native avec interface graphique.

#### 📦 Installation

```powershell
# Télécharger depuis:
# https://fbflipper.com/
```

**Fonctionnalités:**
- 🔍 Inspecteur de réseau (requêtes HTTP)
- 🗄️ Inspecteur de base de données SQLite
- 📊 Logs en temps réel avec filtres
- 🎨 Inspecteur de layout (comme DevTools)

---

## 🔥 Détecter les Crashes

### Scénario 1: Crash au Démarrage

**Symptôme:** L'app se lance puis se ferme immédiatement

**Diagnostic:**
```powershell
adb logcat -v time *:E | Select-String "FATAL|AndroidRuntime"
```

**Cherchez:**
```
12-06 10:30:25.123 FATAL EXCEPTION: main
java.lang.RuntimeException: Unable to start activity
```

---

### Scénario 2: Crash lors d'une Action

**Symptôme:** L'app crash quand vous cliquez sur "Ajouter Lapin"

**Diagnostic:**
1. Reproduisez le crash
2. Regardez immédiatement les logs Metro :
   ```
   ERROR  Error: Cannot read property 'create' of undefined
       at handleSubmit (AddRabbitScreen.js:45)
   ```

---

### Scénario 3: Crash Silencieux

**Symptôme:** Aucune erreur visible, mais fonctionnalité ne marche pas

**Diagnostic:**
```powershell
# Effacer les logs précédents
adb logcat -c

# Surveiller en temps réel
adb logcat -v time ReactNativeJS:D ReactNative:W *:S
```

**Cherchez des `console.log()` ou `console.error()` dans le code**

---

## 🛠️ Commandes Essentielles

### Effacer les Logs

```powershell
adb logcat -c
```

---

### Surveiller en Continu (Mode Watch)

```powershell
# Terminal 1: Metro Bundler
cd c:\Users\GUFO\bunnyapp\BunnyHub
npm start

# Terminal 2: Logcat Filtré
adb logcat -v time ReactNativeJS:I ReactNative:W *:S
```

---

### Exporter les Logs d'un Crash

Après un crash, exportez les derniers logs :

```powershell
adb logcat -d -v time *:E > crash-report.txt
```

**Explication:**
- `-d` = Dump (afficher et quitter)
- `-v time` = Avec timestamps
- `*:E` = Erreurs uniquement

---

## 📋 Checklist Post-Crash

Quand l'app crash, suivez ces étapes :

### ✅ 1. Capturer les Logs

```powershell
adb logcat -d > crash-full.txt
```

---

### ✅ 2. Identifier le Type d'Erreur

**JavaScript Error:**
```
ReactNativeJS: TypeError: Cannot read property...
```

**Native Error:**
```
AndroidRuntime: FATAL EXCEPTION: main
java.lang.NullPointerException
```

**Database Error:**
```
SQLiteException: no such table: rabbits
```

---

### ✅ 3. Trouver la Ligne de Code

**JavaScript:**
```
Error: Division by zero
    at calculateAge (src/utils/helpers.js:23)
    at RabbitCard (src/components/RabbitCard.js:45)
```

➡️ Ouvrez `src/utils/helpers.js` ligne 23

**Native:**
```
at com.bunnyhub.MainActivity.onCreate(MainActivity.java:42)
```

➡️ Ouvrez `android/app/src/main/java/.../MainActivity.java` ligne 42

---

### ✅ 4. Corriger et Recompiler

```powershell
# Si erreur JavaScript uniquement (pas besoin de recompiler)
# Metro recharge automatiquement

# Si erreur native ou configuration
npm run android
```

---

## 🎨 Colorer les Logs (Bonus)

Utilisez **pidcat** pour des logs colorés (alternative à adb logcat).

### Installation

```powershell
pip install pidcat
```

### Utilisation

```powershell
pidcat com.bunnyhub
```

**Avantages:**
- ✅ Logs colorés par niveau (rouge pour erreurs)
- ✅ Filtre automatique sur votre app
- ✅ Plus lisible que logcat brut

---

## 🔧 Scripts Utiles

### Script 1: Surveiller BunnyHub

Créez `watch-logs.ps1` :

```powershell
# watch-logs.ps1
Write-Host "=== Surveillance des Logs BunnyHub ===" -ForegroundColor Green
Write-Host "Appuyez sur Ctrl+C pour arrêter" -ForegroundColor Yellow
Write-Host ""

adb logcat -v time -s ReactNativeJS:I ReactNative:W BunnyHub:D *:S
```

**Usage:**
```powershell
.\watch-logs.ps1
```

---

### Script 2: Exporter les Logs avec Date

Créez `export-logs.ps1` :

```powershell
# export-logs.ps1
$timestamp = Get-Date -Format "yyyy-MM-dd-HHmmss"
$filename = "logs-bunnyhub-$timestamp.txt"

Write-Host "Export des logs vers: $filename" -ForegroundColor Green
adb logcat -d -v time > $filename

Write-Host "✓ Logs exportés avec succès!" -ForegroundColor Green
Write-Host "Fichier: $filename" -ForegroundColor Cyan
```

**Usage:**
```powershell
.\export-logs.ps1
```

---

### Script 3: Monitoring Complet

Créez `monitor.ps1` :

```powershell
# monitor.ps1
Write-Host "=== Monitoring BunnyHub ===" -ForegroundColor Green
Write-Host ""

# Vérifier que le téléphone est connecté
$devices = adb devices
if ($devices -match "R5CT31S8XAP") {
    Write-Host "✓ Téléphone connecté: R5CT31S8XAP" -ForegroundColor Green
} else {
    Write-Host "✗ Téléphone non détecté!" -ForegroundColor Red
    exit 1
}

# Effacer les anciens logs
Write-Host "Effacement des anciens logs..." -ForegroundColor Yellow
adb logcat -c

# Lancer la surveillance
Write-Host ""
Write-Host "=== Logs en Temps Réel ===" -ForegroundColor Cyan
Write-Host "Appuyez sur Ctrl+C pour arrêter" -ForegroundColor Yellow
Write-Host ""

adb logcat -v time ReactNativeJS:I ReactNative:W BunnyHub:D *:S
```

**Usage:**
```powershell
.\monitor.ps1
```

---

## 🐛 Erreurs Courantes

### Erreur 1: "Database not found"

**Log:**
```
ERROR  Error: Database not found
```

**Cause:** Base de données non initialisée

**Solution:**
1. Désinstaller l'app: `adb uninstall com.bunnyhub`
2. Réinstaller: `npm run android`

---

### Erreur 2: "Network request failed"

**Log:**
```
WARN  Possible Unhandled Promise Rejection: Network request failed
```

**Cause:** Pas de connexion Internet (si votre app utilise une API)

**Solution:** BunnyHub fonctionne 100% offline, cette erreur ne devrait pas apparaître

---

### Erreur 3: "Cannot read property 'map' of undefined"

**Log:**
```
ERROR  TypeError: Cannot read property 'map' of undefined
    at RabbitsListScreen.render
```

**Cause:** Liste de lapins non chargée avant le rendu

**Solution:** Ajouter un état de chargement :
```javascript
if (loading) {
  return <ActivityIndicator />;
}
```

---

### Erreur 4: "Metro bundler not running"

**Log:**
```
error: Could not connect to development server
```

**Cause:** Metro n'est pas démarré

**Solution:**
```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub
npm start
```

---

## 📊 Dashboard de Monitoring (Avancé)

Pour un monitoring professionnel, configurez **Sentry** :

### Installation

```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub
npm install @sentry/react-native
```

### Configuration

```javascript
// App.tsx
import * as Sentry from '@sentry/react-native';

Sentry.init({
  dsn: 'VOTRE_DSN_SENTRY',
  tracesSampleRate: 1.0,
});
```

**Avantages:**
- 📧 Notifications email en cas de crash
- 📊 Dashboard web avec statistiques
- 🔍 Stack traces détaillées
- 👥 Suivi des utilisateurs affectés

---

## 🎯 Résumé Rapide

| Objectif | Commande |
|----------|----------|
| **Tous les logs BunnyHub** | `adb logcat -s ReactNativeJS ReactNative BunnyHub` |
| **Erreurs uniquement** | `adb logcat *:E` |
| **Exporter dans un fichier** | `adb logcat > logs.txt` |
| **Effacer les logs** | `adb logcat -c` |
| **Logs JavaScript (Metro)** | `npm start` (dans un terminal séparé) |
| **Logs après un crash** | `adb logcat -d *:E > crash.txt` |

---

## 🚀 Workflow Recommandé

### Développement Normal

```powershell
# Terminal 1
cd c:\Users\GUFO\bunnyapp\BunnyHub
npm start

# Terminal 2
adb logcat -v time ReactNativeJS:I ReactNative:W *:S
```

### Après un Crash

```powershell
# 1. Capturer les logs
adb logcat -d > crash-$(Get-Date -Format "yyyy-MM-dd-HHmmss").txt

# 2. Filtrer les erreurs
adb logcat -d *:E | Select-String "BunnyHub|ReactNative"

# 3. Corriger le code

# 4. Relancer
npm run android
```

---

## 📞 Aide Supplémentaire

Si vous voyez une erreur que vous ne comprenez pas :

1. **Copiez le message d'erreur complet**
2. **Recherchez sur Google:** "react native [message erreur]"
3. **Vérifiez les logs Metro ET logcat** (parfois l'info est dans l'un mais pas l'autre)

---

**Dernière mise à jour:** 6 décembre 2025  
**Version:** 1.0.0  
**App:** BunnyHub - Gestion d'élevage de lapins
