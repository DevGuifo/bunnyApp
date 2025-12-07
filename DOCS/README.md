# 📖 Documentation BunnyHub

**Bienvenue dans la documentation complète de BunnyHub !**

---

## 🚀 DÉMARRAGE RAPIDE

### Nouveau sur le projet ?

**Commencez ici (dans cet ordre) :**

1. 📘 [README Principal](../README.md) - Vue d'ensemble
2. 📗 [GUIDE-DEBUTANT.md](GUIDE-DEBUTANT.md) - Installation pas à pas
3. 📊 [GUIDE-LOGS-RAPIDE.md](GUIDE-LOGS-RAPIDE.md) - Surveiller votre app

**Temps total : 30 minutes** ⏱️

---

## 📚 TOUS LES GUIDES

### 🎯 Pour Débutants (Non-développeurs)

| Document | Description | Durée |
|----------|-------------|-------|
| [GUIDE-DEBUTANT.md](GUIDE-DEBUTANT.md) | Installation complète de A à Z | 30 min |
| [GUIDE-TEST.md](GUIDE-TEST.md) | Tester l'app sur votre téléphone | 10 min |
| [GUIDE-LOGS-RAPIDE.md](GUIDE-LOGS-RAPIDE.md) ⭐ | Surveiller les erreurs (ESSENTIEL) | 5 min |
| [INSTALLER-ADB.md](INSTALLER-ADB.md) | Installer Android Debug Bridge | 15 min |
| [TELEPHONE-PRET.md](TELEPHONE-PRET.md) | Préparer votre téléphone | 5 min |

---

### 💻 Pour Développeurs

| Document | Description | Durée |
|----------|-------------|-------|
| [ARCHITECTURE.md](ARCHITECTURE.md) | Structure du projet | 20 min |
| [RESUME.md](RESUME.md) | Vue technique complète | 15 min |
| [COMMANDES.md](COMMANDES.md) | Toutes les commandes disponibles | 10 min |
| [SURVEILLER-LOGS.md](SURVEILLER-LOGS.md) | Guide complet de monitoring | 30 min |

---

### 📋 Références

| Document | Description |
|----------|-------------|
| [INDEX.md](INDEX.md) | Navigation dans toute la doc |
| [LIVRAISON-FINALE.md](LIVRAISON-FINALE.md) | État d'avancement du projet |
| [COMPILATION-EN-COURS.md](COMPILATION-EN-COURS.md) | Suivi de compilation |

---

## 🛠️ SCRIPTS POWERSHELL

Tous les scripts sont à la racine du projet : `c:\Users\GUFO\bunnyapp\BunnyHub\`

### Scripts Essentiels ⭐

```powershell
# Surveiller tous les logs
.\watch-logs.ps1

# Surveiller uniquement les erreurs
.\watch-errors.ps1

# Menu interactif complet
.\monitor.ps1

# Exporter les logs dans un fichier
.\export-logs.ps1
```

### Script de Configuration

```powershell
# Configurer le PATH Android SDK
.\config-android-path.ps1
```

---

## 🎯 PAR OBJECTIF

### "Je veux installer l'application"

1. [GUIDE-DEBUTANT.md](GUIDE-DEBUTANT.md)
2. [GUIDE-TEST.md](GUIDE-TEST.md)

---

### "L'application crash, que faire ?"

1. [GUIDE-LOGS-RAPIDE.md](GUIDE-LOGS-RAPIDE.md) ⭐
2. Exécuter : `.\export-logs.ps1`
3. Consulter : [SURVEILLER-LOGS.md](SURVEILLER-LOGS.md)

---

### "Je veux comprendre le code"

1. [ARCHITECTURE.md](ARCHITECTURE.md)
2. [RESUME.md](RESUME.md)

---

### "Je veux ajouter une fonctionnalité"

1. [ARCHITECTURE.md](ARCHITECTURE.md) - Structure
2. [RESUME.md](RESUME.md) - Technologies
3. [COMMANDES.md](COMMANDES.md) - Commandes utiles
4. [SURVEILLER-LOGS.md](SURVEILLER-LOGS.md) - Déboguer

---

### "Je ne trouve pas ce que je cherche"

Consultez l'[INDEX.md](INDEX.md) complet !

---

## 📊 ÉTAT DU PROJET

**Version actuelle :** 1.0.0  
**Date :** 6 décembre 2025  
**Statut :** ✅ Application fonctionnelle

### Fonctionnalités Livrées

- ✅ Dashboard avec statistiques
- ✅ Liste des lapins avec filtres
- ✅ Ajout de nouveaux lapins
- ✅ Base de données WatermelonDB
- ✅ Navigation complète
- ✅ 5 données de démonstration

### En Développement

- ⏳ Détails d'un lapin
- ⏳ Modification/suppression
- ⏳ Module de reproduction
- ⏳ Module de tâches

**Détails complets :** [LIVRAISON-FINALE.md](LIVRAISON-FINALE.md)

---

## 🔥 TOP 3 DES DOCUMENTS LES PLUS UTILES

### 1. GUIDE-LOGS-RAPIDE.md ⭐

**Pourquoi ?** Diagnostiquer 90% des problèmes en 5 minutes

**Vous apprendrez à :**
- Voir les logs en temps réel
- Identifier les erreurs
- Exporter pour analyse

**Commande :** `.\watch-logs.ps1`

---

### 2. GUIDE-DEBUTANT.md

**Pourquoi ?** Installation complète pour non-développeurs

**Vous apprendrez à :**
- Installer Node.js
- Installer React Native
- Configurer Android SDK
- Lancer l'app sur votre téléphone

**Durée :** 30 minutes

---

### 3. INDEX.md

**Pourquoi ?** Navigation rapide dans toute la documentation

**Contenu :**
- Index par type de document
- Index par problème
- Index par niveau (débutant/développeur)
- Liens rapides

---

## 💡 ASTUCES

### Recherche Rapide

Dans VS Code, appuyez sur **Ctrl+Shift+F** et cherchez dans tous les fichiers.

### Commandes les Plus Utilisées

```powershell
# Vérifier le téléphone
adb devices

# Lancer l'app
cd c:\Users\GUFO\bunnyapp\BunnyHub
npm run android

# Surveiller les logs
.\monitor.ps1
```

### Fichiers Importants

```
BunnyHub/
├── README.md (démarrage)
├── DOCS/
│   ├── GUIDE-DEBUTANT.md (installation)
│   ├── GUIDE-LOGS-RAPIDE.md ⭐ (monitoring)
│   └── INDEX.md (navigation)
└── *.ps1 (scripts)
```

---

## 📞 BESOIN D'AIDE ?

### Workflow Recommandé

1. **Consultez** [GUIDE-LOGS-RAPIDE.md](GUIDE-LOGS-RAPIDE.md)
2. **Exécutez** `.\monitor.ps1` pour diagnostiquer
3. **Cherchez** dans [INDEX.md](INDEX.md) le document approprié
4. **Exportez** les logs avec `.\export-logs.ps1` si nécessaire

---

## 🎓 PARCOURS D'APPRENTISSAGE

### Niveau 1 : Débutant (1h)

1. ✅ README.md (5 min)
2. ✅ GUIDE-DEBUTANT.md (30 min)
3. ✅ GUIDE-TEST.md (10 min)
4. ✅ GUIDE-LOGS-RAPIDE.md (5 min)

---

### Niveau 2 : Utilisateur (30 min)

1. ✅ GUIDE-LOGS-RAPIDE.md (5 min)
2. ✅ SURVEILLER-LOGS.md (20 min)
3. ✅ Pratiquer avec `.\monitor.ps1` (5 min)

---

### Niveau 3 : Développeur (2h)

1. ✅ ARCHITECTURE.md (20 min)
2. ✅ RESUME.md (15 min)
3. ✅ COMMANDES.md (10 min)
4. ✅ Coder une nouvelle fonctionnalité (1h+)

---

## 📈 STATISTIQUES

**Documentation :**
- 13 documents
- ~4500 lignes
- 5 scripts PowerShell

**Temps de lecture totale :** ~3 heures

**Temps pour démarrer (débutant) :** 1 heure

---

## 🔗 LIENS EXTERNES UTILES

- [React Native Docs](https://reactnative.dev/)
- [WatermelonDB Docs](https://watermelondb.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Android Developer Guide](https://developer.android.com/)

---

## ⭐ DOCUMENTS ESSENTIELS

Pour utiliser BunnyHub efficacement, vous avez SEULEMENT besoin de :

1. **README.md** (racine)
2. **GUIDE-DEBUTANT.md**
3. **GUIDE-LOGS-RAPIDE.md** ⭐
4. **Scripts** : `monitor.ps1`, `watch-logs.ps1`

**Ces 4 ressources = 90% de vos besoins !**

---

**Navigation :**
- [⬆️ Retour au README principal](../README.md)
- [📋 Index complet](INDEX.md)
- [⚡ Guide Logs Rapide](GUIDE-LOGS-RAPIDE.md) ⭐

---

**Dernière mise à jour :** 6 décembre 2025  
**Version de la doc :** 1.0.0
