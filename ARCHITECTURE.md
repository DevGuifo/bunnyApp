# 🏗️ ARCHITECTURE DE L'APPLICATION BUNNYHUB

## 📐 Vue d'Ensemble

```
BunnyHub/
│
├── 📱 Frontend (React Native)
│   ├── src/
│   │   ├── 🗄️  database/          # Base de données locale
│   │   │   ├── models/           # 5 modèles (Rabbit, Mating, Litter, Task, Event)
│   │   │   ├── schemas/          # 5 schémas de tables
│   │   │   └── index.js          # Configuration WatermelonDB
│   │   │
│   │   ├── 📺 screens/            # Écrans de l'application
│   │   │   ├── DashboardScreen.js      ✅ Fonctionnel
│   │   │   ├── RabbitsListScreen.js    ✅ Fonctionnel
│   │   │   ├── AddRabbitScreen.js      ✅ Fonctionnel
│   │   │   ├── MatingsScreen.js        🚧 Placeholder
│   │   │   ├── TasksScreen.js          🚧 Placeholder
│   │   │   └── MoreScreen.js           ✅ Fonctionnel
│   │   │
│   │   ├── 🧩 components/         # Composants réutilisables
│   │   │   ├── Card.js           ✅ Conteneur avec style
│   │   │   ├── Badge.js          ✅ Badges colorés
│   │   │   └── EmptyState.js     ✅ État vide
│   │   │
│   │   ├── 🧭 navigation/         # Configuration navigation
│   │   │   ├── TabNavigator.js   ✅ 5 onglets
│   │   │   └── index.js          ✅ Navigation principale
│   │   │
│   │   ├── 🎨 theme/              # Design system
│   │   │   └── index.js          ✅ Couleurs, typo, espacements
│   │   │
│   │   └── 🔧 utils/              # Utilitaires
│   │       └── seedDatabase.js   ✅ Données de démo
│   │
│   └── App.tsx                    # 🚀 Point d'entrée
│
├── 🤖 android/                    # Code natif Android
│   └── app/
│       └── build.gradle           ✅ Configuré pour icons
│
├── 📦 node_modules/               # Dépendances (893 packages)
├── 📄 package.json                # Configuration projet
├── 📄 babel.config.js             # Configuration Babel
│
└── 📚 Documentation/
    ├── README.md                  ✅ Doc complète
    ├── GUIDE-TEST.md              ✅ Guide test
    ├── RESUME.md                  ✅ Résumé projet
    ├── COMMANDES.md               ✅ Toutes les commandes
    ├── DEMARRAGE.txt              ✅ Démarrage rapide
    └── ARCHITECTURE.md            📖 Ce fichier
```

---

## 🗄️ MODÈLE DE DONNÉES

```
┌─────────────────────────────────────────────────────────────────┐
│                     BASE DE DONNÉES LOCALE                      │
│                        (WatermelonDB)                           │
└─────────────────────────────────────────────────────────────────┘
                                 │
                 ┌───────────────┼───────────────┐
                 │               │               │
          ┌──────▼─────┐  ┌─────▼──────┐  ┌────▼─────┐
          │  RABBITS   │  │  MATINGS   │  │  TASKS   │
          │  (lapins)  │  │(accoupl.)  │  │ (tâches) │
          └──────┬─────┘  └─────┬──────┘  └────┬─────┘
                 │               │               │
       ┌─────────┼───────┐      │         ┌─────┴─────┐
       │         │       │      │         │           │
┌──────▼────┐ ┌─▼───────▼──┐ ┌─▼────────┐│     ┌─────▼─────┐
│  EVENTS   │ │ GENEALOGIE │ │ LITTERS  ││     │ REMINDERS │
│(événem.)  │ │ (parents)  │ │(portées) ││     │ (rappels) │
└───────────┘ └────────────┘ └──────────┘│     └───────────┘
                                          │
                                    ┌─────▼──────┐
                                    │ STATISTICS │
                                    │ (calculs)  │
                                    └────────────┘
```

### Relations :
- **Rabbit** ←→ **Event** (1:N)
- **Rabbit** ←→ **Task** (1:N)
- **Rabbit** ←→ **Mating** (N:N via male_id/female_id)
- **Mating** ←→ **Litter** (1:N)
- **Rabbit** ←→ **Rabbit** (parent/enfant via mother_id/father_id)

---

## 🧭 FLUX DE NAVIGATION

```
┌─────────────────────────────────────────────────────────────┐
│                    APP ENTRY POINT                           │
│                      (App.tsx)                               │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
         ┌─────────────────────────────┐
         │   NavigationContainer       │
         │   (React Navigation)        │
         └─────────────┬───────────────┘
                       │
                       ▼
         ┌─────────────────────────────┐
         │      Stack Navigator        │
         │   (Modales & Détails)       │
         └─────────────┬───────────────┘
                       │
        ┌──────────────┼──────────────┐
        │              │              │
        ▼              ▼              ▼
   ┌────────┐    ┌─────────┐    ┌─────────┐
   │  Main  │    │  Add    │    │ Detail  │
   │ (Tabs) │    │ Rabbit  │    │ Rabbit  │
   └───┬────┘    └─────────┘    └─────────┘
       │
       ▼
┌──────────────────────────────────────────┐
│      BOTTOM TAB NAVIGATOR (5 tabs)       │
├───────┬──────┬──────┬──────┬─────────────┤
│   🏠  │  🐰  │  💕  │  📋  │     ⋯       │
├───────┼──────┼──────┼──────┼─────────────┤
│ Dash  │Lapins│Repro │Tâches│    Plus     │
│ board │      │      │      │             │
└───────┴──────┴──────┴──────┴─────────────┘
```

### Navigation Disponible :
- ✅ **Tabs** : Navigation entre les 5 onglets principaux
- ✅ **Stack** : Navigation vers AddRabbit (modal)
- 🚧 **À venir** : Detail, Edit, Delete screens

---

## 🎨 SYSTÈME DE DESIGN

### Thème de Couleurs
```
┌─────────────────────────────────────────────────────┐
│  PRIMARY     │ #4CAF50 │ ████████████ │ Vert       │
│  SECONDARY   │ #FF9800 │ ████████████ │ Orange     │
│  ERROR       │ #F44336 │ ████████████ │ Rouge      │
│  WARNING     │ #FFC107 │ ████████████ │ Jaune      │
│  SUCCESS     │ #4CAF50 │ ████████████ │ Vert       │
│  BACKGROUND  │ #F5F5F5 │ ████████████ │ Gris clair │
│  SURFACE     │ #FFFFFF │ ████████████ │ Blanc      │
└─────────────────────────────────────────────────────┘
```

### Typographie
```
H1       : 24px, Bold       → Titres principaux
H2       : 20px, SemiBold   → Titres sections
H3       : 18px, SemiBold   → Sous-titres
BODY     : 16px, Regular    → Texte normal
CAPTION  : 14px, Regular    → Légendes
SMALL    : 12px, Regular    → Petits textes
```

### Espacements
```
XS : 4px   ▪
S  : 8px   ▪▪
M  : 16px  ▪▪▪▪
L  : 24px  ▪▪▪▪▪▪
XL : 32px  ▪▪▪▪▪▪▪▪
```

---

## 📱 ÉCRANS PRINCIPAUX

### 1. Dashboard (Accueil)
```
┌──────────────────────────────────────┐
│  🏠 Accueil                          │
├──────────────────────────────────────┤
│                                      │
│  ┌────────────────────────────────┐ │
│  │     MON ÉLEVAGE                │ │
│  │  🐰 12  ♂ 5  ♀ 7              │ │
│  └────────────────────────────────┘ │
│                                      │
│  ┌────────────────────────────────┐ │
│  │     ALERTES                    │ │
│  │  💕 3 gestations en cours      │ │
│  │  📋 5 tâches en attente        │ │
│  └────────────────────────────────┘ │
│                                      │
│  ┌────────────────────────────────┐ │
│  │   ACTIONS RAPIDES              │ │
│  │  [+Lapin] [+Tâche] [+Accoupl] │ │
│  └────────────────────────────────┘ │
│                                      │
└──────────────────────────────────────┘
```

### 2. Liste des Lapins
```
┌──────────────────────────────────────┐
│  🐰 Lapins                   [🔍]    │
├──────────────────────────────────────┤
│  🔎 Rechercher...                    │
├──────────────────────────────────────┤
│  [Tous] [♂] [♀] [Actifs]           │
├──────────────────────────────────────┤
│  ┌────────────────────────────────┐ │
│  │ Fluffy            [Actif]      │ │
│  │ ♀ Néo-Zélandais               │ │
│  └────────────────────────────────┘ │
│  ┌────────────────────────────────┐ │
│  │ Bugs              [Actif]      │ │
│  │ ♂ Géant des Flandres          │ │
│  └────────────────────────────────┘ │
│                                      │
│                              [+] ←── Bouton Flottant
└──────────────────────────────────────┘
```

### 3. Ajouter un Lapin
```
┌──────────────────────────────────────┐
│  ← Ajouter un Lapin                  │
├──────────────────────────────────────┤
│                                      │
│  Nom *                               │
│  [________________]                  │
│                                      │
│  Sexe *                              │
│  [♀ Femelle] [♂ Mâle]               │
│                                      │
│  Race                                │
│  [________________]                  │
│                                      │
│  Couleur                             │
│  [________________]                  │
│                                      │
│  Notes                               │
│  [________________]                  │
│  [________________]                  │
│                                      │
│        [✓ Enregistrer]              │
│                                      │
└──────────────────────────────────────┘
```

---

## 🔄 FLUX DE DONNÉES

### Création d'un Lapin
```
1. User → Remplit formulaire
         ↓
2. Form → Validation (nom obligatoire)
         ↓
3. Database → Création dans WatermelonDB
         ↓
4. State → Mise à jour automatique
         ↓
5. UI → Liste mise à jour (observable)
         ↓
6. Dashboard → Statistiques recalculées
```

### Mode Hors Ligne (Offline-First)
```
┌──────────────────────────────────────┐
│         APPLICATION                  │
│                                      │
│  ┌────────────────────────────────┐ │
│  │   WatermelonDB (SQLite)        │ │
│  │   ● Toutes les données         │ │
│  │   ● Fonctionne hors ligne      │ │
│  └────────────────────────────────┘ │
│                                      │
│  ┌────────────────────────────────┐ │
│  │   Sync Queue                   │ │
│  │   ● is_synced: false           │ │
│  │   ● Attend connexion           │ │
│  └────────────────────────────────┘ │
│                                      │
└──────────┬───────────────────────────┘
           │
           │ (Quand Internet disponible)
           ↓
┌──────────────────────────────────────┐
│         SUPABASE (Cloud)             │
│         🚧 À implémenter             │
└──────────────────────────────────────┘
```

---

## 🛠️ STACK TECHNIQUE

### Frontend
```
React Native 0.82.1
├── React Navigation 6.x        → Navigation
├── WatermelonDB               → Base de données
├── React Native Vector Icons  → Icônes
├── React Native Paper         → Composants UI
├── Date-fns                   → Gestion dates
└── React Hook Form            → Formulaires
```

### Base de Données
```
WatermelonDB
├── SQLite (Storage)           → Stockage local
├── JSI (Performance)          → Performances natives
└── Observable Queries         → Réactivité UI
```

### Build & Dev Tools
```
Metro Bundler                  → JS bundler
Gradle 9.0                     → Build Android
Babel                          → Transpilation
ESLint                         → Linting
```

---

## 📊 PERFORMANCES

### Métriques Cibles
```
Lancement app       : < 3 secondes
Navigation          : < 500ms
Chargement listes   : < 1 seconde
Sauvegarde          : < 500ms
RAM                 : < 150 MB
Taille APK          : < 50 MB
```

### Optimisations Appliquées
- ✅ Hermes Engine activé
- ✅ JSI pour WatermelonDB
- ✅ Lazy loading des relations
- ✅ FlatList pour grandes listes
- ✅ Memo des composants
- ✅ Observable queries (réactivité)

---

## 🚀 ROADMAP

### Phase 1 : MVP (✅ COMPLÉTÉ)
- ✅ Base de données complète
- ✅ Navigation fonctionnelle
- ✅ Dashboard avec stats
- ✅ CRUD Lapins (Create, Read)
- ✅ Design system
- ✅ Mode offline

### Phase 2 : Core Features (🚧 À FAIRE)
- ⏳ Détail lapin
- ⏳ Modification/Suppression
- ⏳ Photos de lapins
- ⏳ Module reproduction
- ⏳ Gestion tâches
- ⏳ Notifications locales

### Phase 3 : Advanced (🔜 FUTUR)
- 🔜 Synchronisation Supabase
- 🔜 Authentification
- 🔜 Statistiques avancées
- 🔜 Export données
- 🔜 Mode multi-élevages

---

## 📚 DOCUMENTATION COMPLÉMENTAIRE

Pour plus d'informations, consultez :

- **README.md** - Documentation générale
- **GUIDE-TEST.md** - Guide de test détaillé
- **RESUME.md** - Résumé de toutes les fonctionnalités
- **COMMANDES.md** - Toutes les commandes utiles
- **DEMARRAGE.txt** - Démarrage rapide

---

**🐰 BunnyHub v1.0.0 - Architecture Document**
*Créé le 6 décembre 2024*
