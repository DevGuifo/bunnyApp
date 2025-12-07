# BunnyHub - Application de Gestion d'Élevage Cunicole

## 🐰 Description
BunnyHub est une application mobile React Native pour gérer votre élevage de lapins. Elle permet de suivre vos lapins, gérer la reproduction, planifier des tâches et bien plus encore.

## 📱 Installation et Test sur Votre Téléphone Android

### Prérequis
1. **Téléphone Android** avec mode développeur activé
2. **Câble USB** pour connecter le téléphone à l'ordinateur
3. **Java JDK** (installé avec Android Studio)

### Étape 1 : Activer le Mode Développeur sur Android
1. Sur votre téléphone, allez dans **Paramètres**
2. Descendez jusqu'à **À propos du téléphone**
3. Tapez **7 fois** sur "Numéro de build"
4. Retournez dans **Paramètres** → **Options pour les développeurs**
5. Activez **Débogage USB**

### Étape 2 : Connecter Votre Téléphone
1. Branchez votre téléphone à l'ordinateur avec le câble USB
2. Sur le téléphone, acceptez "Autoriser le débogage USB"
3. Sélectionnez "Toujours autoriser depuis cet ordinateur"

### Étape 3 : Lancer l'Application

Ouvrez PowerShell dans le dossier du projet et exécutez :

```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub
npx react-native run-android
```

**L'application va :**
- Se compiler (cela peut prendre 5-10 minutes la première fois)
- S'installer automatiquement sur votre téléphone
- Se lancer automatiquement

### Étape 4 : Développement en Direct

Une fois l'app lancée, pour voir vos modifications en temps réel :

```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub
npm start
```

Puis sur votre téléphone, secouez l'appareil pour ouvrir le menu développeur.

## 🎯 Fonctionnalités Actuelles

### ✅ Fonctionnalités Implémentées
- **Dashboard** : Vue d'ensemble de l'élevage avec statistiques
- **Liste des Lapins** : Voir tous vos lapins avec filtres (sexe, statut)
- **Ajout de Lapin** : Formulaire complet pour enregistrer un nouveau lapin
- **Base de données locale** : Toutes les données sont stockées localement (hors ligne)
- **Données de démonstration** : 5 lapins et 3 tâches pré-créés au premier lancement

### 🚧 Fonctionnalités à Venir
- Détail d'un lapin avec historique complet
- Modification et suppression de lapins
- Gestion des accouplements et gestations
- Suivi des portées
- Gestion des tâches et rappels
- Notifications
- Synchronisation cloud (Supabase)
- Export des données

## 📂 Structure du Projet

```
BunnyHub/
├── src/
│   ├── components/      # Composants réutilisables (Card, Badge, etc.)
│   ├── database/        # Configuration WatermelonDB
│   │   ├── models/      # Modèles de données
│   │   └── schemas/     # Schémas de base de données
│   ├── navigation/      # Configuration de la navigation
│   ├── screens/         # Écrans de l'application
│   ├── theme/           # Couleurs, typographie, styles
│   └── utils/           # Fonctions utilitaires
├── android/             # Code natif Android
└── App.tsx              # Point d'entrée de l'application
```

## 🛠️ Technologies Utilisées

- **React Native** : Framework mobile cross-platform
- **WatermelonDB** : Base de données locale performante
- **React Navigation** : Navigation entre écrans
- **React Native Vector Icons** : Icônes Material Design
- **React Native Paper** : Composants UI Material Design

## 🐛 Dépannage

### Le téléphone n'est pas détecté
```powershell
# Vérifier que le téléphone est connecté
adb devices
```

Si rien n'apparaît :
1. Débranchez et rebranchez le câble USB
2. Vérifiez que le débogage USB est activé
3. Changez le mode USB en "Transfert de fichiers" sur le téléphone

### L'application ne se lance pas
```powershell
# Nettoyer le cache
cd android
./gradlew clean
cd ..
npm start -- --reset-cache
```

### Erreur de compilation
```powershell
# Réinstaller les dépendances
rm -rf node_modules
npm install --legacy-peer-deps
```

## 📝 Prochaines Étapes de Développement

### Phase 1 : MVP (Minimum Viable Product) - ✅ TERMINÉE

1. ✅ Écran Dashboard avec statistiques
2. ✅ Liste des lapins avec filtres
3. ✅ Formulaire d'ajout de lapin
4. ✅ Base de données WatermelonDB (5 tables)
5. ✅ Données de démonstration
6. ✅ Navigation complète
7. ✅ Documentation complète (~4500 lignes)
8. ✅ Scripts de monitoring (6 scripts PowerShell)

**Date de livraison :** 6 décembre 2025  
**Statut :** Application fonctionnelle testée sur device R5CT31S8XAP

---

### Phase 2 : Gestion Complète des Lapins - 🔄 EN COURS

**Objectif :** CRUD complet pour la gestion des lapins

#### Fonctionnalités à Développer

1. **Écran de Détail d'un Lapin** (Priorité P1)
   - Affichage de toutes les informations
   - Photo du lapin
   - Historique des événements
   - Statistiques individuelles
   - **Durée estimée :** 2 heures

2. **Modification d'un Lapin** (Priorité P1)
   - Formulaire de modification pré-rempli
   - Validation des données
   - Sauvegarde des modifications
   - **Durée estimée :** 1 heure

3. **Suppression d'un Lapin** (Priorité P1)
   - Dialogue de confirmation
   - Suppression en cascade (accouplements, portées)
   - Message de confirmation
   - **Durée estimée :** 1 heure

4. **Gestion des Photos** (Priorité P2)
   - Prendre une photo avec la caméra
   - Sélectionner depuis la galerie
   - Rogner et redimensionner
   - Stockage local
   - **Durée estimée :** 2 heures

**Durée totale estimée :** 6 heures  
**Livraison prévue :** À définir

---

### Phase 3 : Module de Reproduction (Priorité P1)

**Objectif :** Gérer les accouplements et les portées

#### Fonctionnalités à Développer

1. **Écran des Accouplements**
   - Liste de tous les accouplements
   - Formulaire d'enregistrement
   - Sélection du père et de la mère
   - Date d'accouplement
   - **Durée estimée :** 2 heures

2. **Calendrier de Gestation**
   - Calcul automatique de la date de mise bas (31 jours)
   - Alertes 3 jours avant
   - Préparation de la cage à onglet
   - **Durée estimée :** 2 heures

3. **Enregistrement des Portées**
   - Nombre de lapereaux nés
   - Nombre vivants/morts
   - Poids de naissance
   - Suivi du sevrage (28-35 jours)
   - **Durée estimée :** 2 heures

4. **Statistiques de Reproduction**
   - Taux de fertilité par lapin
   - Nombre moyen de lapereaux par portée
   - Taux de survie
   - Graphiques
   - **Durée estimée :** 2 heures

**Durée totale estimée :** 8 heures  
**Livraison prévue :** À définir

---

### Phase 4 : Module de Tâches et Rappels (Priorité P1)

**Objectif :** Planifier et suivre les tâches quotidiennes

#### Fonctionnalités à Développer

1. **Écran des Tâches**
   - Liste de toutes les tâches
   - Filtres (à faire, complété, en retard)
   - Tri par date/priorité
   - **Durée estimée :** 1 heure

2. **Ajout/Modification de Tâches**
   - Titre et description
   - Date d'échéance
   - Priorité (haute, moyenne, basse)
   - Association à un lapin (optionnel)
   - **Durée estimée :** 2 heures

3. **Marquer comme Complété**
   - Checkbox rapide
   - Date de complétion automatique
   - Historique des tâches complétées
   - **Durée estimée :** 1 heure

4. **Tâches Récurrentes** (Priorité P3)
   - Nettoyage hebdomadaire
   - Vaccination annuelle
   - Pesée mensuelle
   - **Durée estimée :** 2 heures

**Durée totale estimée :** 6 heures  
**Livraison prévue :** À définir

---

### Phase 5 : Fonctionnalités Avancées (Priorité P2-P3)

**Objectif :** Améliorer l'expérience utilisateur

#### Fonctionnalités à Développer

1. **Notifications Locales** (Priorité P2)
   - Rappels de tâches
   - Alertes de gestation
   - Notifications de sevrage
   - **Durée estimée :** 3 heures

2. **Graphiques et Statistiques** (Priorité P2)
   - Évolution du cheptel
   - Statistiques de reproduction
   - Analyse de santé
   - **Durée estimée :** 4 heures

3. **Export des Données** (Priorité P2)
   - Export CSV
   - Export PDF avec rapport complet
   - Partage par email
   - **Durée estimée :** 3 heures

4. **Backup et Restauration** (Priorité P2)
   - Backup automatique local
   - Export/Import de la base de données
   - **Durée estimée :** 2 heures

5. **Synchronisation Cloud** (Priorité P3)
   - Intégration Supabase
   - Sync multi-appareils
   - Backup cloud
   - **Durée estimée :** 8 heures

**Durée totale estimée :** 20 heures  
**Livraison prévue :** À définir

---

### 📊 Avancement Global du Projet

```
Phase 1 (MVP)           ████████████████████ 100% ✅
Phase 2 (CRUD Lapins)   ░░░░░░░░░░░░░░░░░░░░   0% 🔄
Phase 3 (Reproduction)  ░░░░░░░░░░░░░░░░░░░░   0% ⏳
Phase 4 (Tâches)        ░░░░░░░░░░░░░░░░░░░░   0% ⏳
Phase 5 (Avancé)        ░░░░░░░░░░░░░░░░░░░░   0% ⏳

TOTAL:                  ████░░░░░░░░░░░░░░░░  20%
```

**Heures investies :** 11h (Phase 1)  
**Heures restantes estimées :** 40h (Phases 2-5)  
**Heures totales prévues :** 51h

---

## 🚀 Démarrage Rapide

### Pour Utiliser l'Application

```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub
.\start.ps1
```

**Menu interactif avec 7 options :**
1. 🚀 Lancer l'application
2. 📊 Surveiller les logs
3. 🔴 Voir uniquement les erreurs
4. 💾 Exporter les logs
5. 🎛️ Menu complet (monitoring)
6. 📚 Ouvrir la documentation
7. ❌ Quitter

### Pour Surveiller les Logs

```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub
.\watch-logs.ps1
```

### Documentation Complète

Consultez **DOCS/GUIDE-LOGS-RAPIDE.md** pour maîtriser le monitoring et le débogage.

---

## 📞 Support

Pour toute question ou problème :
- Vérifiez la section Dépannage ci-dessus
- Consultez les logs dans la console PowerShell
- Regardez les messages d'erreur sur le téléphone

## 📄 Licence

Projet BunnyHub - © 2024
