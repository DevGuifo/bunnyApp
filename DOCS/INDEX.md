# 📚 INDEX DE LA DOCUMENTATION - BunnyHub

**Application de gestion d'élevage de lapins**

---

## 🎯 DÉMARRAGE RAPIDE

Pour les **débutants non-développeurs**, commencez par :

1. **README.md** - Vue d'ensemble du projet
2. **GUIDE-DEBUTANT.md** - Instructions pas à pas pour démarrer
3. **GUIDE-TEST.md** - Comment tester l'application

---

## 📖 DOCUMENTATION COMPLÈTE

### 🏗️ Architecture et Structure

| Document | Description | Pour qui ? |
|----------|-------------|-----------|
| **ARCHITECTURE.md** | Structure du projet, organisation des dossiers | Développeurs |
| **RESUME.md** | Résumé technique complet | Tous |
| **LIVRAISON.md** | État d'avancement, fonctionnalités livrées | Tous |

---

### 🚀 Installation et Configuration

| Document | Description | Pour qui ? |
|----------|-------------|-----------|
| **README.md** | Guide d'installation principal | Tous |
| **GUIDE-DEBUTANT.md** | Guide ultra-détaillé pour débutants | Débutants |
| **INSTALLER-ADB.md** | Installation d'Android Debug Bridge | Débutants |
| **TELEPHONE-PRET.md** | Préparer son téléphone pour le développement | Débutants |

---

### 🧪 Tests et Développement

| Document | Description | Pour qui ? |
|----------|-------------|-----------|
| **GUIDE-TEST.md** | Comment tester sur téléphone USB | Tous |
| **COMMANDES.md** | Toutes les commandes utiles | Développeurs |

---

### 📊 Monitoring et Débogage

| Document | Description | Pour qui ? |
|----------|-------------|-----------|
| **GUIDE-LOGS-RAPIDE.md** ⭐ | **Guide rapide pour surveiller les logs** | **Débutants** |
| **SURVEILLER-LOGS.md** | Guide complet de surveillance des logs | Tous |
| **COMPILATION-EN-COURS.md** | Suivi de la compilation Android | Tous |

---

### 📜 Scripts PowerShell

| Script | Description | Usage |
|--------|-------------|-------|
| **watch-logs.ps1** ⭐ | Surveiller tous les logs en temps réel | `.\watch-logs.ps1` |
| **watch-errors.ps1** | Surveiller uniquement les erreurs | `.\watch-errors.ps1` |
| **export-logs.ps1** | Exporter les logs dans un fichier | `.\export-logs.ps1` |
| **monitor.ps1** ⭐ | Menu interactif complet | `.\monitor.ps1` |
| **config-android-path.ps1** | Configurer le PATH Android SDK | `.\config-android-path.ps1` |

---

## 🎓 PARCOURS D'APPRENTISSAGE

### Niveau 1 : Débutant Absolu

**Objectif :** Faire fonctionner l'application sur mon téléphone

1. ✅ **README.md** - Comprendre le projet
2. ✅ **GUIDE-DEBUTANT.md** - Installer tout ce qu'il faut
3. ✅ **INSTALLER-ADB.md** - Installer ADB si nécessaire
4. ✅ **TELEPHONE-PRET.md** - Préparer le téléphone
5. ✅ **GUIDE-TEST.md** - Lancer l'application

**Durée estimée :** 1-2 heures (première fois)

---

### Niveau 2 : Utilisateur

**Objectif :** Utiliser l'application et comprendre les erreurs

1. ✅ **GUIDE-LOGS-RAPIDE.md** - Surveiller les logs (indispensable !)
2. ✅ **SURVEILLER-LOGS.md** - Guide complet du monitoring
3. ✅ Scripts PowerShell (`monitor.ps1`, `watch-logs.ps1`)

**Durée estimée :** 30 minutes

---

### Niveau 3 : Développeur Junior

**Objectif :** Modifier le code et ajouter des fonctionnalités

1. ✅ **ARCHITECTURE.md** - Comprendre la structure du projet
2. ✅ **RESUME.md** - Vue technique complète
3. ✅ **COMMANDES.md** - Maîtriser les commandes
4. ✅ **LIVRAISON.md** - Voir ce qui reste à faire

**Durée estimée :** 2-3 heures

---

## 🔍 RECHERCHE PAR PROBLÈME

### "Mon téléphone n'est pas détecté"

📖 **INSTALLER-ADB.md** → Section "Vérification"  
📖 **TELEPHONE-PRET.md** → Section "Débogage USB"

**Commande rapide :**
```powershell
adb devices
```

---

### "L'application crash au démarrage"

📖 **GUIDE-LOGS-RAPIDE.md** ⭐ → Section "L'app crash au démarrage"  
📖 **SURVEILLER-LOGS.md** → Section "Détecter les Crashes"

**Commande rapide :**
```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub
.\export-logs.ps1
```

---

### "Je ne comprends pas les logs"

📖 **GUIDE-LOGS-RAPIDE.md** ⭐ → Section "Comprendre les Logs"  
📖 **SURVEILLER-LOGS.md** → Section "Méthodes de Surveillance"

**Commande rapide :**
```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub
.\monitor.ps1
```

---

### "La compilation est très longue"

📖 **COMPILATION-EN-COURS.md** → Section "Temps Estimé"

**Réponse rapide :** Première compilation = 5-10 minutes, ensuite 30-60 secondes

---

### "Je veux ajouter une fonctionnalité"

📖 **ARCHITECTURE.md** → Comprendre la structure  
📖 **RESUME.md** → Voir les technologies utilisées  
📖 **LIVRAISON.md** → Voir ce qui existe déjà

---

### "Quelles commandes puis-je utiliser ?"

📖 **COMMANDES.md** → Toutes les commandes disponibles  
📖 **GUIDE-LOGS-RAPIDE.md** → Commandes de monitoring

---

## 📊 DOCUMENTS PAR TYPE

### 📘 Guides Complets (Lecture longue)

- GUIDE-DEBUTANT.md
- SURVEILLER-LOGS.md
- ARCHITECTURE.md
- GUIDE-TEST.md

### ⚡ Guides Rapides (Copier-coller)

- GUIDE-LOGS-RAPIDE.md ⭐
- TELEPHONE-PRET.md
- COMMANDES.md

### 📋 Références Techniques

- RESUME.md
- ARCHITECTURE.md
- LIVRAISON.md

### 🛠️ Installation et Setup

- README.md
- INSTALLER-ADB.md
- config-android-path.ps1

---

## 🎯 SCÉNARIOS D'UTILISATION

### Scénario 1 : Premier Lancement

**"Je n'ai jamais développé, je veux juste tester l'app"**

1. README.md (5 min)
2. GUIDE-DEBUTANT.md (30 min)
3. INSTALLER-ADB.md si nécessaire (10 min)
4. TELEPHONE-PRET.md (5 min)
5. GUIDE-TEST.md (5 min)

**Total : 1 heure**

---

### Scénario 2 : Surveillance Quotidienne

**"L'app est installée, je veux surveiller les erreurs"**

1. GUIDE-LOGS-RAPIDE.md (5 min)
2. Lancer `.\monitor.ps1` (1 min)

**Total : 6 minutes**

---

### Scénario 3 : Diagnostic d'un Crash

**"L'app a crashé, je veux comprendre pourquoi"**

1. `.\export-logs.ps1` (immédiat)
2. GUIDE-LOGS-RAPIDE.md → Section "Checklist Après un Crash" (10 min)
3. SURVEILLER-LOGS.md → Section "Détecter les Crashes" (5 min)

**Total : 15 minutes**

---

### Scénario 4 : Développement d'une Nouvelle Fonctionnalité

**"Je veux ajouter un écran pour gérer les portées"**

1. ARCHITECTURE.md → Comprendre la structure (15 min)
2. RESUME.md → Voir les technologies (10 min)
3. Coder la fonctionnalité (variable)
4. `.\watch-logs.ps1` pendant les tests (continu)

**Total : 25 min + développement**

---

## 📱 COMMANDES LES PLUS UTILISÉES

### Top 5 pour Débutants

```powershell
# 1. Vérifier que le téléphone est connecté
adb devices

# 2. Lancer l'application sur le téléphone
cd c:\Users\GUFO\bunnyapp\BunnyHub
npm run android

# 3. Surveiller les logs
cd c:\Users\GUFO\bunnyapp\BunnyHub
.\watch-logs.ps1

# 4. Voir uniquement les erreurs
cd c:\Users\GUFO\bunnyapp\BunnyHub
.\watch-errors.ps1

# 5. Menu complet
cd c:\Users\GUFO\bunnyapp\BunnyHub
.\monitor.ps1
```

---

### Top 5 pour Développeurs

```powershell
# 1. Recompiler et lancer
cd c:\Users\GUFO\bunnyapp\BunnyHub
npm run android

# 2. Lancer Metro Bundler
cd c:\Users\GUFO\bunnyapp\BunnyHub
npm start

# 3. Surveiller les logs JS
adb logcat -s ReactNativeJS

# 4. Nettoyer et recompiler
cd c:\Users\GUFO\bunnyapp\BunnyHub\android
.\gradlew clean
cd ..
npm run android

# 5. Exporter les logs avec timestamp
cd c:\Users\GUFO\bunnyapp\BunnyHub
.\export-logs.ps1
```

---

## 📞 AIDE ET SUPPORT

### Je suis bloqué, que faire ?

1. **Cherchez dans cet index** le document qui correspond à votre problème
2. **Utilisez Ctrl+F** dans les documents pour chercher un mot-clé
3. **Consultez GUIDE-LOGS-RAPIDE.md** pour diagnostiquer les erreurs
4. **Exportez les logs** avec `.\export-logs.ps1` pour analyse

---

### Structure des Documents

Tous les guides suivent cette structure :

- 🎯 **Objectif** : Ce que vous allez apprendre
- 📋 **Prérequis** : Ce qu'il faut avoir avant
- ⚡ **Commandes Rapides** : Copier-coller direct
- 📖 **Explications Détaillées** : Comprendre ce qui se passe
- ❓ **Questions Fréquentes** : Solutions aux problèmes courants

---

## 🗂️ ORGANISATION DES FICHIERS

```
BunnyHub/
├── 📄 README.md (démarrage principal)
├── 📜 *.ps1 (scripts PowerShell)
├── 📁 DOCS/
│   ├── GUIDE-DEBUTANT.md
│   ├── GUIDE-TEST.md
│   ├── GUIDE-LOGS-RAPIDE.md ⭐
│   ├── SURVEILLER-LOGS.md
│   ├── ARCHITECTURE.md
│   ├── RESUME.md
│   ├── LIVRAISON.md
│   ├── COMMANDES.md
│   ├── INSTALLER-ADB.md
│   ├── TELEPHONE-PRET.md
│   ├── COMPILATION-EN-COURS.md
│   └── INDEX.md (ce fichier)
└── 📁 src/ (code source)
```

---

## 📅 DERNIÈRE MISE À JOUR

**Date :** 6 décembre 2025  
**Version :** 1.0.0  
**App :** BunnyHub  
**Statut :** ✅ Application compilée et fonctionnelle

---

## ⭐ DOCUMENTS ESSENTIELS

Pour un **débutant non-développeur**, les documents **indispensables** sont :

1. **README.md** - Vue d'ensemble
2. **GUIDE-DEBUTANT.md** - Installation complète
3. **GUIDE-LOGS-RAPIDE.md** ⭐ - Surveiller les erreurs
4. **Scripts** : `monitor.ps1`, `watch-logs.ps1`

**Ces 4 ressources vous permettent d'utiliser BunnyHub à 100% !**

---

**Navigation :**
- [Retour au README principal](../README.md)
- [Guide Débutant](GUIDE-DEBUTANT.md)
- [Guide Logs Rapide](GUIDE-LOGS-RAPIDE.md) ⭐
