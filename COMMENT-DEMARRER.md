# 🐰 BunnyHub - COMMENT DÉMARRER

**Version simple pour non-développeurs**

---

## ⚡ DÉMARRAGE ULTRA-RAPIDE

### Ouvrez PowerShell et tapez :

```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub
.\start.ps1
```

**C'est tout !** Le script fait tout automatiquement. 🎉

---

## 📋 MENU DU SCRIPT

Quand vous lancez `.\start.ps1`, vous verrez un menu :

```
1. 🚀 Lancer l'application
2. 📊 Surveiller les logs
3. 🔴 Voir uniquement les erreurs
4. 💾 Exporter les logs
5. 🎛️ Menu complet (monitoring)
6. 📚 Ouvrir la documentation
7. ❌ Quitter
```

---

## 🎯 ACTIONS COURANTES

### Lancer l'application

```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub
.\start.ps1
# Choisir : 1
```

**Temps :** 30-60 secondes  
**Résultat :** L'app s'ouvre sur votre téléphone

---

### Voir les logs en temps réel

```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub
.\start.ps1
# Choisir : 2
```

**Pour arrêter :** Appuyez sur `Ctrl+C`

---

### Diagnostiquer un crash

```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub
.\start.ps1
# Choisir : 4 (Exporter les logs)
```

**Résultat :** Un fichier `.txt` avec tous les logs

---

## 📚 DOCUMENTATION

Tous les guides sont dans le dossier `DOCS/` :

| Document | Quand l'utiliser ? |
|----------|-------------------|
| **GUIDE-LOGS-RAPIDE.md** ⭐ | L'app crash ou bug |
| **GUIDE-DEBUTANT.md** | Première installation |
| **INDEX.md** | Trouver un guide spécifique |

---

## 🔧 COMMANDES MANUELLES

Si vous préférez taper les commandes directement :

### Voir si le téléphone est connecté
```powershell
adb devices
```

### Lancer l'application
```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub
npm run android
```

### Voir les logs
```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub
.\watch-logs.ps1
```

---

## ❓ PROBLÈMES FRÉQUENTS

### "Le script ne se lance pas"

**Solution :**
```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub
```
Vérifiez que vous êtes dans le bon dossier.

---

### "ADB non trouvé"

**Solution :**
```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub
.\config-android-path.ps1
```

---

### "L'app crash"

**Solution :**
```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub
.\start.ps1
# Choisir : 4 (Exporter les logs)
```

Puis consultez **DOCS/GUIDE-LOGS-RAPIDE.md**

---

## 🎓 POUR ALLER PLUS LOIN

**Lisez dans cet ordre :**

1. ✅ Ce fichier (COMMENT-DEMARRER.md) - Vous y êtes ! ✓
2. ✅ DOCS/GUIDE-LOGS-RAPIDE.md - Comprendre les logs
3. ✅ DOCS/INDEX.md - Explorer toute la doc

**Durée totale : 15 minutes**

---

## 📞 AIDE RAPIDE

**Tout le reste est expliqué dans :**

```
DOCS/
├── GUIDE-LOGS-RAPIDE.md ⭐ (ESSENTIEL)
├── GUIDE-DEBUTANT.md
└── INDEX.md
```

---

**Commande magique pour tout faire :**

```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub; .\start.ps1
```

**C'est aussi simple que ça ! 🐰**

---

**Version :** 1.0.0  
**Date :** 6 décembre 2025
