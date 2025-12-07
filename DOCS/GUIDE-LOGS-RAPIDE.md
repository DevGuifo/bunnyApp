# 🚀 GUIDE RAPIDE - Surveiller les Logs BunnyHub

**Pour non-développeurs** | **Copier-coller les commandes** 📋

---

## ⚡ COMMANDES RAPIDES

### 📊 Voir Tous les Logs

```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub
.\watch-logs.ps1
```

**Que fait cette commande ?**
- Affiche tous les logs de BunnyHub en temps réel
- Filtre uniquement les infos importantes
- Appuyez sur **Ctrl+C** pour arrêter

---

### 🔴 Voir Seulement les Erreurs

```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub
.\watch-errors.ps1
```

**Que fait cette commande ?**
- Affiche SEULEMENT les erreurs et crashes
- Si rien ne s'affiche = tout va bien ! ✅
- Appuyez sur **Ctrl+C** pour arrêter

---

### 💾 Sauvegarder les Logs

```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub
.\export-logs.ps1
```

**Que fait cette commande ?**
- Exporte tous les logs dans un fichier `.txt`
- Le fichier contient la date et l'heure dans son nom
- Vous pouvez l'envoyer par email pour diagnostiquer un problème

---

### 🎛️ Menu Complet (Recommandé)

```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub
.\monitor.ps1
```

**Que fait cette commande ?**
- Vérifie l'état du téléphone et de l'app
- Propose un menu avec 5 options :
  1. Voir tous les logs
  2. Voir seulement les erreurs
  3. Exporter dans un fichier
  4. Effacer les anciens logs
  5. Quitter

---

## 🎯 SCÉNARIOS COURANTS

### L'app crash au démarrage

```powershell
# 1. Capturer les logs immédiatement après le crash
cd c:\Users\GUFO\bunnyapp\BunnyHub
.\export-logs.ps1

# 2. Ouvrir le fichier créé et chercher "ERROR" ou "FATAL"
```

---

### L'app crash quand je clique sur un bouton

```powershell
# 1. Lancer la surveillance AVANT de reproduire le crash
cd c:\Users\GUFO\bunnyapp\BunnyHub
.\watch-errors.ps1

# 2. Dans l'app, refaire l'action qui cause le crash
# 3. Lire l'erreur qui s'affiche dans PowerShell
```

---

### L'app est lente ou ne répond plus

```powershell
# 1. Surveiller tous les logs pour voir ce qui se passe
cd c:\Users\GUFO\bunnyapp\BunnyHub
.\watch-logs.ps1

# 2. Cherchez des messages comme "Loading..." ou "Fetching..."
```

---

### Vérifier que tout fonctionne bien

```powershell
# Lancer le monitoring complet
cd c:\Users\GUFO\bunnyapp\BunnyHub
.\monitor.ps1

# Si tous les ✓ sont verts, tout va bien !
```

---

## 🔍 COMPRENDRE LES LOGS

### Format d'un Log

```
12-06 10:30:15.234  2345  2456 I ReactNativeJS: Message du log
│                   │     │    │ │              │
│                   │     │    │ │              └─ Message
│                   │     │    │ └─ Source (ReactNativeJS, ReactNative, BunnyHub)
│                   │     │    └─ Niveau (I=Info, W=Warning, E=Error)
│                   │     └─ Thread ID
│                   └─ Process ID
└─ Date et heure
```

### Niveaux d'Importance

| Lettre | Nom | Signification | Action |
|--------|-----|---------------|--------|
| `I` | Info | Information normale | ✅ Tout va bien |
| `W` | Warning | Avertissement | ⚠️ À surveiller |
| `E` | Error | Erreur | 🔴 Problème à corriger |
| `F` | Fatal | Critique | 💥 Crash imminent |

---

## 📋 CHECKLIST APRÈS UN CRASH

1. ✅ **Capturer les logs**
   ```powershell
   cd c:\Users\GUFO\bunnyapp\BunnyHub
   .\export-logs.ps1
   ```

2. ✅ **Ouvrir le fichier créé**
   - Chercher les lignes avec `ERROR` ou `FATAL`
   - Noter le message d'erreur

3. ✅ **Identifier la cause**
   - **JavaScript Error** → Problème dans le code React Native
   - **Native Error** → Problème dans le code Android
   - **Database Error** → Problème avec la base de données

4. ✅ **Redémarrer l'app**
   ```powershell
   # Sur le téléphone, fermez l'app complètement
   # Puis rouvrez-la
   ```

5. ✅ **Si le problème persiste**
   ```powershell
   # Désinstaller et réinstaller
   adb uninstall com.bunnyhub
   cd c:\Users\GUFO\bunnyapp\BunnyHub
   npm run android
   ```

---

## 🛠️ COMMANDES MANUELLES (Avancé)

Si les scripts ne fonctionnent pas, utilisez ces commandes directement :

### Surveiller les logs
```powershell
adb logcat -v time -s ReactNativeJS ReactNative BunnyHub
```

### Surveiller les erreurs uniquement
```powershell
adb logcat -v time *:E
```

### Exporter dans un fichier
```powershell
adb logcat -d > logs.txt
```

### Effacer les anciens logs
```powershell
adb logcat -c
```

### Voir si le téléphone est connecté
```powershell
adb devices
```

### Voir si l'app est installée
```powershell
adb shell pm list packages | Select-String "bunnyhub"
```

---

## 📚 RESSOURCES

| Document | Description |
|----------|-------------|
| `SURVEILLER-LOGS.md` | Guide complet et détaillé |
| `watch-logs.ps1` | Script de surveillance complète |
| `watch-errors.ps1` | Script de surveillance des erreurs |
| `export-logs.ps1` | Script d'export des logs |
| `monitor.ps1` | Menu interactif complet |

---

## ❓ QUESTIONS FRÉQUENTES

### Pourquoi les scripts ne marchent pas ?

**Vérifiez que vous êtes dans le bon dossier :**
```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub
```

**Vérifiez que le téléphone est connecté :**
```powershell
adb devices
# Doit afficher: R5CT31S8XAP    device
```

---

### Comment arrêter la surveillance ?

Appuyez sur **Ctrl+C** dans PowerShell.

---

### Les logs défilent trop vite !

**Option 1:** Exporter dans un fichier
```powershell
.\export-logs.ps1
```

**Option 2:** Surveiller uniquement les erreurs
```powershell
.\watch-errors.ps1
```

---

### Comment savoir si c'est grave ?

| Niveau | Gravité | Exemple | Action |
|--------|---------|---------|--------|
| `I` (Info) | ✅ Pas grave | "Dashboard loaded" | Rien à faire |
| `W` (Warning) | ⚠️ À surveiller | "Deprecated API" | Pas urgent |
| `E` (Error) | 🔴 Grave | "Database not found" | À corriger |
| `F` (Fatal) | 💥 Très grave | "App crashed" | Crash immédiat |

---

### L'app fonctionne mais je veux vérifier

```powershell
# Lancer le monitoring
cd c:\Users\GUFO\bunnyapp\BunnyHub
.\monitor.ps1

# Choisir option 1 (Surveiller tous les logs)
# Utiliser l'app normalement
# Si vous ne voyez que des "I" (Info) → tout va bien !
```

---

## 🎯 RÉSUMÉ ULTRA-RAPIDE

**Voir les logs en temps réel :**
```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub; .\watch-logs.ps1
```

**Voir seulement les erreurs :**
```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub; .\watch-errors.ps1
```

**Exporter pour analyse :**
```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub; .\export-logs.ps1
```

**Menu complet :**
```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub; .\monitor.ps1
```

---

**Version:** 1.0.0  
**Date:** 6 décembre 2025  
**App:** BunnyHub
