# CAHIER DES CHARGES TECHNIQUE
## Application BunnyHub - Gestion d'Élevage Cunicole

**Version:** 1.0  
**Date:** Décembre 2024  
**Client:** Projet BunnyHub  
**Stack Technique:** React Native + WatermelonDB + Supabase

---

## 1. PRÉSENTATION DU PROJET

### 1.1 Contexte
BunnyHub est une application mobile destinée aux éleveurs de lapins en Afrique pour simplifier, automatiser et organiser la gestion de leur élevage. L'application vise à devenir la référence africaine pour le suivi, la productivité et la rentabilité de la cuniculture.

### 1.2 Objectifs Stratégiques
- Faciliter l'enregistrement et le suivi de chaque lapin
- Simplifier la reproduction et le suivi des gestations
- Gérer les soins, tâches, objectifs et rappels
- Offrir une expérience accessible, même hors connexion
- Fournir une vue globale du fonctionnement de l'élevage
- Permettre l'export et la sauvegarde des données

### 1.3 Public Cible
- Éleveurs débutants
- Éleveurs semi-professionnels
- Associations d'éleveurs
- Formateurs cunicoles
- Jeunes entrepreneurs ruraux

---

## 2. ARCHITECTURE TECHNIQUE

### 2.1 Stack Technologique Retenue

#### Frontend
- **Framework:** React Native (dernière version stable)
- **Langage:** TypeScript (recommandé pour la robustesse)
- **Navigation:** React Navigation v6+
- **Gestion d'état:** React Context API + Hooks ou Zustand
- **UI Components:** React Native Paper ou Native Base
- **Formulaires:** React Hook Form
- **Validation:** Yup ou Zod

#### Base de Données Locale
- **ORM Local:** WatermelonDB
- **Stockage:** SQLite (intégré via WatermelonDB)
- **Synchronisation:** Mécanisme de sync bidirectionnel avec Supabase

#### Backend & Cloud
- **BaaS:** Supabase
  - PostgreSQL pour la base de données
  - Supabase Auth pour l'authentification
  - Supabase Storage pour les images
  - Supabase Realtime (optionnel pour phase 2)

#### Autres Dépendances
- **Date Management:** date-fns ou dayjs
- **Notifications:** react-native-push-notification ou notifee
- **Permissions:** react-native-permissions
- **Images:** react-native-image-picker
- **Charts:** react-native-chart-kit ou victory-native
- **Export:** react-native-fs + react-native-share

### 2.2 Architecture de Données

#### Schéma WatermelonDB (Local)

**Table: rabbits**
```
id: string (UUID)
name: string
sex: enum('male', 'female')
breed: string
color: string
birth_date: date
acquisition_date: date
status: enum('active', 'sold', 'dead', 'retired')
photo_uri: string (local)
photo_url: string (cloud)
mother_id: string (nullable)
father_id: string (nullable)
notes: text
created_at: timestamp
updated_at: timestamp
is_synced: boolean
```

**Table: matings**
```
id: string (UUID)
male_id: string (foreign key)
female_id: string (foreign key)
mating_date: date
expected_birth_date: date (calculé +31 jours)
actual_birth_date: date (nullable)
status: enum('planned', 'pregnant', 'completed', 'failed')
notes: text
created_at: timestamp
updated_at: timestamp
is_synced: boolean
```

**Table: litters**
```
id: string (UUID)
mating_id: string (foreign key)
birth_date: date
total_born: integer
alive_count: integer
dead_count: integer
weaning_date: date (calculé +28 jours)
notes: text
created_at: timestamp
updated_at: timestamp
is_synced: boolean
```

**Table: tasks**
```
id: string (UUID)
title: string
description: text
task_type: enum('feeding', 'cleaning', 'treatment', 'vaccination', 'other')
due_date: date
priority: enum('low', 'medium', 'high')
status: enum('pending', 'completed', 'cancelled')
recurrence: enum('none', 'daily', 'weekly', 'monthly')
rabbit_id: string (nullable, foreign key)
completed_at: timestamp (nullable)
created_at: timestamp
updated_at: timestamp
is_synced: boolean
```

**Table: goals**
```
id: string (UUID)
title: string
description: text
target_value: integer
current_value: integer
goal_type: enum('rabbit_count', 'reproduction', 'sales', 'other')
deadline: date
status: enum('active', 'completed', 'cancelled')
created_at: timestamp
updated_at: timestamp
is_synced: boolean
```

**Table: events**
```
id: string (UUID)
rabbit_id: string (foreign key)
event_type: enum('birth', 'death', 'sale', 'treatment', 'vaccination', 'weight', 'other')
event_date: date
description: text
value: string (nullable, pour poids, prix vente, etc.)
created_at: timestamp
updated_at: timestamp
is_synced: boolean
```

**Table: sync_log**
```
id: string (UUID)
table_name: string
record_id: string
action: enum('create', 'update', 'delete')
synced: boolean
sync_attempts: integer
last_sync_attempt: timestamp
error_message: text (nullable)
created_at: timestamp
```

#### Schéma Supabase (Cloud)
Réplication des mêmes tables avec ajout de:
- `user_id` sur toutes les tables pour multi-utilisateur
- Row Level Security (RLS) activé
- Politiques d'accès par utilisateur

---

## 3. SPÉCIFICATIONS FONCTIONNELLES DÉTAILLÉES

### 3.1 Module: Gestion des Lapins

#### User Stories
**US-01:** En tant qu'éleveur, je veux ajouter un nouveau lapin avec ses caractéristiques pour le suivre dans mon élevage.

**US-02:** En tant qu'éleveur, je veux voir la liste complète de mes lapins avec filtres (sexe, race, statut) pour retrouver facilement un lapin.

**US-03:** En tant qu'éleveur, je veux consulter la fiche détaillée d'un lapin avec son historique complet.

**US-04:** En tant qu'éleveur, je veux prendre et stocker des photos de mes lapins.

**US-05:** En tant qu'éleveur, je veux modifier le statut d'un lapin (actif, vendu, mort, retiré).

#### Écrans Requis
1. **Liste des Lapins**
   - Affichage en grille ou liste
   - Filtres: sexe, race, statut
   - Recherche par nom
   - Badge de statut coloré
   - Bouton flottant "Ajouter"

2. **Fiche Lapin (Détail)**
   - Photo principale
   - Informations générales (carte)
   - Généalogie (parents si renseignés)
   - Historique chronologique (événements)
   - Statistiques reproduction (si reproducteur)
   - Actions: Modifier, Changer statut, Supprimer

3. **Formulaire Ajout/Modification**
   - Champs: nom, sexe, race, couleur, date naissance, photo
   - Sélection des parents (optionnel)
   - Notes libres
   - Validation obligatoire: nom, sexe, date naissance

### 3.2 Module: Reproduction

#### User Stories
**US-06:** En tant qu'éleveur, je veux enregistrer un accouplement entre deux lapins pour suivre la gestation.

**US-07:** En tant qu'éleveur, je veux recevoir des rappels automatiques pour les mises bas prévues.

**US-08:** En tant qu'éleveur, je veux enregistrer une portée avec le nombre de lapereaux nés.

**US-09:** En tant qu'éleveur, je veux voir le calendrier de toutes mes gestations en cours.

#### Règles Métier
- Gestation: 31 jours en moyenne (paramétrable)
- Sevrage: 28 jours après naissance (paramétrable)
- Alerte 3 jours avant mise bas prévue
- Une femelle ne peut avoir qu'une gestation active à la fois
- Calcul automatique de la date de mise bas prévue

#### Écrans Requis
1. **Liste Accouplements**
   - Filtres par statut (en gestation, terminés)
   - Vue calendrier et vue liste
   - Indicateur jours restants

2. **Créer Accouplement**
   - Sélection mâle (liste filtrée)
   - Sélection femelle (liste filtrée, hors gestation)
   - Date accouplement
   - Date prévue calculée automatiquement
   - Notes

3. **Enregistrer Portée**
   - Lien vers l'accouplement
   - Date naissance réelle
   - Nombre total nés
   - Nombre vivants
   - Nombre morts
   - Notes

4. **Calendrier Reproductions**
   - Vue mensuelle
   - Points colorés par statut
   - Tap pour voir détails

### 3.3 Module: Tâches & Rappels

#### User Stories
**US-10:** En tant qu'éleveur, je veux créer des tâches récurrentes (alimentation, nettoyage) pour ne rien oublier.

**US-11:** En tant qu'éleveur, je veux recevoir des notifications pour mes tâches du jour.

**US-12:** En tant qu'éleveur, je veux marquer une tâche comme terminée.

**US-13:** En tant qu'éleveur, je veux voir toutes mes tâches à venir et en retard.

#### Écrans Requis
1. **Liste Tâches**
   - Onglets: Aujourd'hui, À venir, Terminées, En retard
   - Checkbox pour compléter rapidement
   - Badge priorité
   - Badge lapin concerné (si applicable)

2. **Créer/Modifier Tâche**
   - Titre
   - Description
   - Type de tâche (select)
   - Date d'échéance
   - Priorité
   - Récurrence (none, daily, weekly, monthly)
   - Lapin concerné (optionnel)

3. **Notifications**
   - Notification journalière à 8h pour tâches du jour
   - Notification 1h avant tâches urgentes
   - Possibilité de désactiver par type

### 3.4 Module: Objectifs & Progression

#### User Stories
**US-14:** En tant qu'éleveur, je veux définir des objectifs chiffrés pour mon élevage.

**US-15:** En tant qu'éleveur, je veux visualiser ma progression vers mes objectifs.

**US-16:** En tant qu'éleveur, je veux voir des statistiques simples sur mon élevage.

#### Écrans Requis
1. **Liste Objectifs**
   - Cartes avec barre de progression
   - Pourcentage atteint
   - Deadline

2. **Créer Objectif**
   - Titre
   - Type (nombre lapins, reproductions, ventes)
   - Valeur cible
   - Date limite

3. **Statistiques**
   - Graphiques simples (barres, lignes)
   - Évolution population
   - Taux de reproduction
   - Mortalité

### 3.5 Module: Dashboard

#### Composants Requis
- **Carte Statistiques Rapides**
  - Nombre total lapins actifs
  - Nombre mâles / femelles
  - Nombre gestations en cours

- **Carte Alertes**
  - Mises bas imminentes (< 3 jours)
  - Tâches en retard
  - Tâches du jour

- **Carte Événements Récents**
  - Naissances récentes
  - Décès
  - Ventes
  - Dernières 5 entrées

- **Carte Objectifs**
  - 2-3 objectifs principaux avec progression

- **Actions Rapides**
  - Boutons: Ajouter lapin, Nouvelle tâche, Nouvel accouplement

---

## 4. SPÉCIFICATIONS TECHNIQUES

### 4.1 Mode Hors-Ligne (Offline-First)

#### Stratégie de Synchronisation

**Phase 1: Écriture Locale**
- Toutes les opérations (CREATE, UPDATE, DELETE) s'effectuent d'abord sur WatermelonDB
- Flag `is_synced: false` sur chaque enregistrement modifié
- Enregistrement dans `sync_log` pour traçabilité

**Phase 2: Synchronisation Automatique**
- Détection connexion internet via NetInfo
- Tentative de sync toutes les 5 minutes si connecté
- Sync au démarrage de l'app si connecté
- Bouton "Synchroniser maintenant" dans paramètres

**Phase 3: Upload vers Supabase**
```javascript
// Pseudo-code
syncToCloud() {
  1. Récupérer tous les records non synchronisés (is_synced: false)
  2. Grouper par table et action (create/update/delete)
  3. Pour chaque record:
     - Uploader vers Supabase
     - Si succès: marquer is_synced: true
     - Si échec: incrémenter sync_attempts, logger erreur
  4. Upload des images vers Supabase Storage
  5. Mettre à jour photo_url dans record
}
```

**Phase 4: Download depuis Supabase**
```javascript
syncFromCloud() {
  1. Récupérer last_sync_timestamp local
  2. Fetch records modifiés depuis cette date
  3. Pour chaque record distant:
     - Si n'existe pas localement: INSERT
     - Si existe et distant plus récent: UPDATE
     - Si conflit: appliquer stratégie (dernière écriture gagne)
  4. Mettre à jour last_sync_timestamp
}
```

#### Gestion des Conflits
- **Stratégie:** Last Write Wins (dernière écriture gagne)
- Comparaison via `updated_at` timestamp
- Log des conflits pour analyse ultérieure
- Possibilité d'ajouter résolution manuelle en phase 2

### 4.2 Gestion des Images

**Stockage Local**
- Compression avant stockage (max 1024px, qualité 80%)
- Stockage dans dossier app: `{appDir}/photos/{rabbit_id}/`
- Nom fichier: `{timestamp}.jpg`
- Stockage URI dans WatermelonDB

**Upload Cloud**
- Upload vers Supabase Storage lors de la sync
- Bucket: `rabbit-photos`
- Path: `{user_id}/{rabbit_id}/{filename}`
- Génération URL publique signée (24h)
- Mise à jour `photo_url` dans DB

**Optimisations**
- Lazy loading des images
- Cache avec react-native-fast-image
- Placeholder pendant chargement
- Fallback image par défaut

### 4.3 Notifications Locales

**Implémentation**
- Utiliser `@notifee/react-native` (meilleure compatibilité Android)
- Planification notifications pour:
  - Tâches quotidiennes (8h du matin)
  - Mises bas imminentes (J-3, J-1)
  - Rappels personnalisés utilisateur

**Permissions**
- Demander permission notifications au premier lancement
- Gérer refus gracieusement
- Paramètre pour activer/désactiver par type

### 4.4 Performance & Optimisation

**WatermelonDB**
- Indexation sur: `status`, `sex`, `birth_date`, `due_date`
- Requêtes observables pour UI réactive
- Lazy loading des relations
- Batch operations pour imports massifs

**React Native**
- FlatList avec `windowSize` optimisé pour grandes listes
- Memo des composants coûteux
- useCallback pour fonctions passées en props
- Code splitting si nécessaire

**Taille App**
- Optimiser images et assets
- Activer Hermes engine
- ProGuard/R8 pour Android
- Target: < 50 MB

---

## 5. INTERFACE UTILISATEUR (UI/UX)

### 5.1 Design System

#### Palette de Couleurs
```
Primary: #4CAF50 (vert nature)
Secondary: #FF9800 (orange chaleureux)
Background: #F5F5F5 (gris clair)
Surface: #FFFFFF
Error: #F44336
Warning: #FFC107
Success: #4CAF50
Text Primary: #212121
Text Secondary: #757575
```

#### Typographie
- **Famille:** System font (SF Pro iOS, Roboto Android)
- **Échelle:**
  - H1: 24px, Bold
  - H2: 20px, SemiBold
  - H3: 18px, SemiBold
  - Body: 16px, Regular
  - Caption: 14px, Regular
  - Small: 12px, Regular

#### Espacements
- XS: 4px
- S: 8px
- M: 16px
- L: 24px
- XL: 32px

#### Composants Réutilisables
- **Card:** Conteneur avec ombre légère, border-radius 12px
- **Button:** 3 variantes (primary, secondary, outline)
- **Input:** Style uniforme avec label flottant
- **Badge:** Petites étiquettes colorées (statuts)
- **Avatar:** Photos lapins arrondies
- **EmptyState:** Illustrations + texte quand liste vide
- **LoadingIndicator:** Spinner cohérent

### 5.2 Navigation

**Structure:**
```
Tab Navigator (Bottom)
├── Dashboard (Home)
├── Lapins (Rabbits)
├── Reproduction
├── Tâches (Tasks)
└── Plus (More)
    ├── Objectifs
    ├── Statistiques
    ├── Paramètres
    └── À Propos

Stack Navigator par section
```

**Transitions:**
- Navigation fluide (slide horizontal)
- Modal pour formulaires (slide vertical)
- Animations cohérentes partout

### 5.3 Iconographie

**Bibliothèque:** react-native-vector-icons (MaterialCommunityIcons)

**Icônes Principales:**
- Dashboard: home-outline
- Lapins: rabbit
- Reproduction: heart-multiple
- Tâches: clipboard-check-outline
- Objectifs: target
- Paramètres: cog-outline
- Mâle: gender-male
- Femelle: gender-female
- Ajouter: plus-circle
- Calendrier: calendar
- Notification: bell-outline
- Statistiques: chart-bar

### 5.4 États & Feedbacks

**Loading States:**
- Skeleton screens pour listes
- Spinner pour actions
- Progress bar pour uploads

**Empty States:**
- Illustration + texte encourageant
- Bouton d'action principal

**Error States:**
- Message clair et actionnable
- Bouton "Réessayer"
- Icône adaptée

**Success States:**
- Toast notifications (2s)
- Animation de succès si action majeure

---

## 6. EXIGENCES NON-FONCTIONNELLES

### 6.1 Performance

**Temps de Réponse:**
- Lancement app: < 3 secondes
- Navigation entre écrans: < 500ms
- Chargement listes: < 1 seconde
- Sauvegarde formulaire: < 500ms

**Consommation:**
- RAM: < 150 MB en utilisation normale
- Stockage: Base de données < 50 MB pour 1000 lapins
- Batterie: Pas de drain excessif

### 6.2 Compatibilité

**Android:**
- Version minimale: Android 8.0 (API 26)
- Version cible: Android 14 (API 34)
- Architectures: arm64-v8a, armeabi-v7a

**Appareils:**
- Optimisé pour écrans 5" à 6.5"
- Support tablettes (responsive)
- Fonctionne sur entrée/milieu de gamme (2GB RAM min)

### 6.3 Sécurité

**Authentification:**
- Supabase Auth avec email/password
- Option connexion anonyme (local only)
- Token JWT avec refresh

**Données:**
- Encryption locale avec SQLCipher (optionnel phase 2)
- HTTPS obligatoire pour API calls
- Row Level Security sur Supabase

**Permissions:**
- Camera: pour photos
- Storage: pour sauvegarde locale
- Notifications: pour rappels

### 6.4 Fiabilité

**Sauvegarde:**
- Auto-save toutes les 30 secondes lors édition
- Backup automatique local hebdomadaire
- Export manuel vers fichier JSON

**Récupération:**
- Gestion erreurs gracieuse
- Retry automatique pour sync (max 3 tentatives)
- Logs d'erreur pour debug

### 6.5 Accessibilité

- Tailles de police ajustables
- Contrastes respectant WCAG AA minimum
- Labels accessibles pour screen readers
- Touch targets minimum 44x44px

---

## 7. DÉVELOPPEMENT

### 7.1 Méthodologie

**Approche:** Agile Scrum (sprints 2 semaines)

**Phases:**
1. **Phase 1 (MVP - 6 semaines)**
   - Setup projet + architecture
   - CRUD Lapins complet
   - Dashboard basique
   - Mode offline basique

2. **Phase 2 (Core Features - 6 semaines)**
   - Module Reproduction complet
   - Module Tâches complet
   - Sync bidirectionnelle
   - Notifications

3. **Phase 3 (Polish - 4 semaines)**
   - Module Objectifs
   - Statistiques et graphiques
   - Exports
   - Tests et corrections bugs

4. **Phase 4 (Release - 2 semaines)**
   - Tests finaux
   - Documentation utilisateur
   - Préparation stores
   - Lancement beta

### 7.2 Environnements

**Développement:**
- Supabase projet dev
- Test devices: 2-3 Android différents
- Expo Go pour prototypage rapide

**Staging:**
- Supabase projet staging
- Build APK pour tests beta
- Testeurs externes (5-10 éleveurs)

**Production:**
- Supabase projet production
- Google Play Store (Alpha → Beta → Production)
- Monitoring et analytics

### 7.3 Tests

**Tests Unitaires:**
- Jest pour logique métier
- Couverture minimale: 60%

**Tests d'Intégration:**
- Test des flux critiques
- Sync offline/online
- CRUD complet

**Tests Manuels:**
- Checklist par feature
- Tests utilisateurs (beta testers)
- Tests sur différents devices

**Tests de Performance:**
- 1000+ lapins dans DB
- Synchronisation volumétrie
- Utilisation prolongée

### 7.4 Outils & Configuration

**Gestionnaire de Code:**
- Git + GitHub/GitLab
- Branches: main, develop, feature/*
- Pull requests obligatoires

**CI/CD:**
- GitHub Actions ou GitLab CI
- Build automatiques
- Tests automatiques
- Déploiement auto vers stores (phase avancée)

**Monitoring:**
- Sentry pour crash reporting
- Analytics: Firebase Analytics ou Mixpanel (simple)
- Supabase logs pour backend

---

## 8. LIVRABLES

### 8.1 Code Source

- Repository Git complet
- README avec instructions installation
- Documentation inline
- .env.example avec variables nécessaires

### 8.2 Application

- APK signée pour Android
- Version Google Play Store ready
- Icônes et splashscreen
- Assets optimisés

### 8.3 Documentation

**Documentation Technique:**
- Architecture détaillée
- Guide setup développement
- API documentation (si nécessaire)
- Guide contribution

**Documentation Utilisateur:**
- Guide démarrage rapide (PDF/in-app)
- Tutoriels par fonctionnalité
- FAQ
- Vidéos démo (optionnel)

### 8.4 Données de Test

- Script de seed avec données exemple
- 50 lapins pré-remplis
- Accouplements et portées exemple
- Tâches type configurées

---

## 9. MAINTENANCE & ÉVOLUTION

### 9.1 Maintenance Corrective

- Corrections bugs critiques: < 24h
- Bugs majeurs: < 1 semaine
- Bugs mineurs: prochaine release
- Hotfix si nécessaire

### 9.2 Maintenance Évolutive

**Phase 2 (après MVP):**
- Comptes multi-élevages
- Collaboration utilisateurs
- Analyse avancée performances
- Comparaisons cycles reproduction

**Phase 3 (long terme):**
- Marketplace éleveurs
- Réseau social éleveurs
- Formation intégrée
- IA pour conseils personnalisés

### 9.3 Support Utilisateur

- Email support
- FAQ dans l'app
- Système de feedback intégré
- Canal communauté (WhatsApp/Telegram)

---

## 10. BUDGET & PLANNING ESTIMATIF

### 10.1 Ressources Humaines

**Équipe Recommandée:**
- 1 Développeur React Native Senior (lead)
- 1 Développeur React Native Junior
- 1 UI/UX Designer (temps partiel)
- 1 Product Owner / Chef de projet

### 10.2 Durée Estimée

- **MVP:** 6 semaines
- **Version 1.0 complète:** 16-18 semaines
- **Tests beta:** 2-4 semaines
- **Total:** ~20-22 semaines (5-6 mois)

### 10.3 Coûts Estimés

**Services Cloud (Supabase):**
- Free tier: 0€/mois (500 MB database, 1 GB storage)
- Pro tier: ~25€/mois (recommandé en production)

**Stores:**
- Google Play: 25$ one-time fee

**Outils:**
- Design: Figma (gratuit ou ~12€/mois)
- Monitoring: Sentry free tier

**Note:** Coûts RH non inclus (dépendent des tarifs freelance/agence/interne)

---

## 11. RISQUES & MITIGATIONS

| Risque | Impact | Probabilité | Mitigation |
|--------|--------|-------------|------------|
| Complexité sync offline | Élevé | Moyen | POC précoce, lib éprouvée (WatermelonDB) |
| Performance devices low-end | Moyen | Élevé | Tests fréquents, optimisations précoces |
| Adoption utilisateurs | Élevé | Moyen | UX simple, onboarding guidé, tests beta |
| Bugs critiques production | Élevé | Faible | Tests rigoureux, monitoring, hotfix rapide |
| Dépassement délais | Moyen | Moyen | Planning réaliste, sprints courts, MVP focus |
| Coûts cloud imprévus | Faible | Faible | Monitoring usage, optimisation requêtes |

---

## 12. CRITÈRES D'ACCEPTATION

### 12.1 Critères Fonctionnels

✅ Toutes les user stories MVP implémentées et testées  
✅ Application fonctionne 100% hors ligne  
✅ Synchronisation bidirectionnelle opérationnelle  
✅ Notifications locales fonctionnelles  
✅ Dashboard affiche données en temps réel  
✅ Export des données possible  

### 12.2 Critères Techniques

✅ Code clean, commenté, maintenable  
✅ Architecture respectée  
✅ Tests passent avec succès  
✅ Performance respecte les seuils définis  
✅ Pas de crash bloquant  
✅ Compatible Android 8.0+  

### 12.3 Critères UX

✅ Navigation intuitive et fluide  
✅ Design cohérent sur tous les écrans  
✅ Feedbacks visuels appropriés  
✅ Temps de chargement acceptables  
✅ Messages d'erreur clairs  
✅ Onboarding explicite  

---

## 13. ANNEXES

### 13.1 Glossaire

- **BaaS:** Backend as a Service
- **CRUD:** Create, Read, Update, Delete
- **ORM:** Object-Relational Mapping
- **RLS:** Row Level Security
- **MVP:** Minimum Viable Product
- **POC:** Proof of Concept

### 13.2 Références

- React Native: https://reactnative.dev
- WatermelonDB: https://watermelondb.dev
- Supabase: https://supabase.com/docs
- React Navigation: https://reactnavigation.org

### 13.3 Contacts Projet

- Product Owner: [À définir]
- Tech Lead: [À définir]
- Designer: [À définir]

---

**Document préparé pour:** BunnyHub Project  
**Date:** Décembre 2024  
**Version:** 1.0 - Draft Initial