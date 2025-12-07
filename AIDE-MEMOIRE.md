# 🚀 AIDE-MÉMOIRE BUNNYHUB

**Commandes essentielles à portée de main**

---

## ⚡ COMMANDE PRINCIPALE

```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub; .\start.ps1
```

**Cette commande lance un menu interactif qui fait tout !**

---

## 📊 SURVEILLANCE DES LOGS

### Surveiller tous les logs

```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub
.\watch-logs.ps1
```

**Arrêter :** `Ctrl+C`

---

### Surveiller uniquement les erreurs

```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub
.\watch-errors.ps1
```

**Arrêter :** `Ctrl+C`

---

### Menu complet

```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub
.\monitor.ps1
```

---

### Exporter les logs

```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub
.\export-logs.ps1
```

**Résultat :** Fichier `logs-bunnyhub-YYYY-MM-DD-HHMMSS.txt`

---

## 🚀 LANCER L'APPLICATION

### Première fois (5-10 minutes)

```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub
npm run android
```

### Fois suivantes (30-60 secondes)

```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub
npm run android
```

---

## 🔧 COMMANDES DE BASE

### Vérifier le téléphone

```powershell
adb devices
```

**Résultat attendu :**
```
List of devices attached
R5CT31S8XAP    device
```

---

### Lancer Metro Bundler

```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub
npm start
```

**Dans un terminal séparé !**

---

### Nettoyer et recompiler

```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub\android
.\gradlew clean
cd ..
npm run android
```

**Utiliser si :** Erreurs de compilation persistantes

---

## 🐛 DIAGNOSTIC

### Capturer les logs après un crash

```powershell
adb logcat -d > crash.txt
```

---

### Voir les dernières erreurs

```powershell
adb logcat -d *:E | Select-Object -Last 50
```

---

### Effacer les logs

```powershell
adb logcat -c
```

---

## 📱 GESTION DE L'APP

### Désinstaller

```powershell
adb uninstall com.bunnyhub
```

---

### Réinstaller

```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub
npm run android
```

---

### Voir si l'app est installée

```powershell
adb shell pm list packages | Select-String "bunnyhub"
```

---

## 📚 DOCUMENTATION

| Fichier | Utilité |
|---------|---------|
| `COMMENT-DEMARRER.md` | Démarrage ultra-simple |
| `DOCS/GUIDE-LOGS-RAPIDE.md` | Surveiller les logs |
| `DOCS/INDEX.md` | Navigation complète |
| `DOCS/GUIDE-DEBUTANT.md` | Installation détaillée |

---

## 🎯 SCÉNARIOS

### L'app crash au démarrage

```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub
.\export-logs.ps1
# Puis ouvrir le fichier créé
```

---

### Je veux ajouter une fonctionnalité

```powershell
# 1. Modifier le code dans src/
# 2. Tester
cd c:\Users\GUFO\bunnyapp\BunnyHub
npm run android
# 3. Surveiller les erreurs
.\watch-errors.ps1
```

---

### L'app ne se lance plus

```powershell
# 1. Désinstaller
adb uninstall com.bunnyhub

# 2. Nettoyer
cd c:\Users\GUFO\bunnyapp\BunnyHub\android
.\gradlew clean
cd ..

# 3. Réinstaller
npm run android
```

---

## 🔥 RACCOURCIS CLAVIER

**Dans PowerShell :**
- `Ctrl+C` - Arrêter un processus
- `Ctrl+L` - Effacer l'écran
- `↑` / `↓` - Historique des commandes
- `Tab` - Autocomplétion

---

## 📞 EN CAS DE PROBLÈME

**1. Vérifier le téléphone**
```powershell
adb devices
```

**2. Exporter les logs**
```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub
.\export-logs.ps1
```

**3. Consulter la doc**
```powershell
# Ouvrir dans VS Code
code .\DOCS\GUIDE-LOGS-RAPIDE.md
```

---

## 🎓 COMMANDES PAR NIVEAU

### Débutant

```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub; .\start.ps1
adb devices
.\watch-logs.ps1
.\export-logs.ps1
```

---

### Intermédiaire

```powershell
npm run android
npm start
.\monitor.ps1
adb logcat -v time ReactNativeJS:I *:S
```

---

### Avancé

```powershell
cd android; .\gradlew clean; cd ..
adb logcat -d *:E > crash.txt
adb shell dumpsys package com.bunnyhub
adb shell run-as com.bunnyhub
```

---

## 🗂️ STRUCTURE DU PROJET

```
BunnyHub/
├── start.ps1 ⭐ (SCRIPT PRINCIPAL)
├── watch-logs.ps1
├── watch-errors.ps1
├── export-logs.ps1
├── monitor.ps1
├── COMMENT-DEMARRER.md
├── AIDE-MEMOIRE.md (ce fichier)
├── DOCS/
│   ├── GUIDE-LOGS-RAPIDE.md ⭐
│   ├── GUIDE-DEBUTANT.md
│   ├── INDEX.md
│   └── ...
└── src/
    ├── screens/
    ├── components/
    ├── database/
    └── navigation/
```

---

## 💡 ASTUCES

### Alias PowerShell (Optionnel)

Créez un fichier `profile.ps1` pour des raccourcis :

```powershell
# Dans PowerShell
notepad $PROFILE

# Ajoutez ces lignes :
function bh { cd c:\Users\GUFO\bunnyapp\BunnyHub }
function bhs { cd c:\Users\GUFO\bunnyapp\BunnyHub; .\start.ps1 }
function bhl { cd c:\Users\GUFO\bunnyapp\BunnyHub; .\watch-logs.ps1 }
```

**Utilisation :**
```powershell
bh    # Se déplacer dans BunnyHub
bhs   # Lancer le menu start
bhl   # Surveiller les logs
```

---

## 📋 CHECKLIST QUOTIDIENNE

Avant de développer :

- [ ] `adb devices` - Téléphone connecté ?
- [ ] `.\watch-logs.ps1` - Logs prêts dans un terminal
- [ ] VS Code ouvert sur le projet
- [ ] Documentation accessible (DOCS/)

---

## 🎯 RESSOURCES RAPIDES

| Besoin | Commande / Fichier |
|--------|-------------------|
| **Lancer l'app** | `.\start.ps1` |
| **Voir les logs** | `.\watch-logs.ps1` |
| **Diagnostiquer** | `DOCS/GUIDE-LOGS-RAPIDE.md` |
| **Apprendre** | `DOCS/GUIDE-DEBUTANT.md` |
| **Naviguer** | `DOCS/INDEX.md` |

---

**Imprimez cette page et gardez-la à portée de main ! 📄**

---

**Version :** 1.0.0  
**Date :** 6 décembre 2025  
**App :** BunnyHub
