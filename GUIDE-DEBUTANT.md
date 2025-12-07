# 🎓 GUIDE POUR DÉBUTANT - BUNNYHUB

## 👋 BIENVENUE !

Ce guide est fait pour vous qui n'êtes **pas développeur**. Je vais vous expliquer simplement ce qui a été créé et comment l'utiliser.

---

## 🤔 QU'EST-CE QUE C'EST ?

**BunnyHub** est une application mobile pour **Android** qui vous aide à gérer votre élevage de lapins.

Imaginez une application comme :
- 📱 WhatsApp (pour le côté mobile)
- 📊 Excel (pour les données)
- 📷 Instagram (pour le design)

Mais spécialement faite pour **gérer des lapins** ! 🐰

---

## ✅ CE QUI EXISTE DÉJÀ

### 1. L'Application Fonctionne !
✅ Elle peut s'installer sur votre téléphone Android
✅ Elle fonctionne **sans Internet** (hors ligne)
✅ Vos données sont sauvegardées sur votre téléphone
✅ Le design est moderne et facile à utiliser

### 2. Ce Que Vous Pouvez Faire
✅ **Voir tous vos lapins** dans une liste
✅ **Ajouter un nouveau lapin** avec ses informations
✅ **Chercher** un lapin par son nom
✅ **Filtrer** par sexe (mâles/femelles) ou statut
✅ **Voir des statistiques** (combien de lapins, mâles, femelles)

### 3. Données de Démonstration
Quand vous lancez l'app la première fois, **5 lapins** sont déjà créés pour que vous puissiez tester :
- Fluffy (femelle)
- Bugs (mâle)
- Cottontail (femelle)
- Thumper (mâle)
- Snowball (femelle)

---

## 📱 COMMENT TESTER SUR VOTRE TÉLÉPHONE

### Étape 1 : Préparer Votre Téléphone (5 minutes)

1. **Activez le Mode Développeur**
   - Ouvrez les **Paramètres** de votre téléphone
   - Allez dans **À propos du téléphone**
   - Trouvez **"Numéro de build"** ou **"Version du logiciel"**
   - **Tapez 7 fois dessus** rapidement
   - Vous verrez "Vous êtes développeur !"

2. **Activez le Débogage USB**
   - Retournez dans les Paramètres
   - Cherchez **"Options pour les développeurs"** (nouveau menu)
   - Activez **"Débogage USB"**
   - Si demandé, acceptez

3. **Branchez le Câble USB**
   - Connectez votre téléphone à l'ordinateur avec un câble USB
   - Sur votre téléphone, vous verrez "Autoriser le débogage USB ?"
   - Cochez **"Toujours autoriser"**
   - Appuyez sur **"OK"**

### Étape 2 : Lancer L'Application (10 minutes)

1. **Ouvrez PowerShell sur l'ordinateur**
   - Appuyez sur les touches **Windows + X**
   - Cliquez sur **"Windows PowerShell"**

2. **Tapez ces commandes** (une par une) :

```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub
npm run android
```

3. **PATIENCE !** ⏰
   - La **première fois**, ça prend **5 à 10 minutes**
   - Vous verrez plein de texte défiler
   - C'est normal, l'application se compile
   - Ne fermez **PAS** la fenêtre !

4. **L'App Se Lance**
   - Quand c'est fini, l'app s'installe automatiquement sur votre téléphone
   - Elle se lance toute seule
   - Vous verrez le logo puis l'écran d'accueil

---

## 🎮 UTILISER L'APPLICATION

### Écran d'Accueil (Dashboard)
```
┌─────────────────────────────┐
│  🏠 Accueil                 │
├─────────────────────────────┤
│                             │
│  MON ÉLEVAGE                │
│  🐰 5 lapins actifs         │
│  ♂ 2 mâles                  │
│  ♀ 3 femelles               │
│                             │
│  ALERTES                    │
│  💕 0 gestation en cours    │
│  📋 3 tâches en attente     │
│                             │
│  ACTIONS RAPIDES            │
│  [+ Lapin] [+ Tâche] [...]  │
│                             │
└─────────────────────────────┘
```

**Ce que vous voyez :**
- Le nombre de lapins que vous avez
- Combien de mâles et femelles
- Des boutons pour ajouter rapidement

### Liste des Lapins
```
┌─────────────────────────────┐
│  🐰 Lapins          🔍      │
├─────────────────────────────┤
│  🔎 Rechercher...           │
├─────────────────────────────┤
│  [Tous] [♂] [♀] [Actifs]   │
├─────────────────────────────┤
│                             │
│  ┌───────────────────────┐ │
│  │ Fluffy     [Actif]    │ │
│  │ ♀ Néo-Zélandais       │ │
│  │ Notes: Très calme...  │ │
│  └───────────────────────┘ │
│                             │
│  ┌───────────────────────┐ │
│  │ Bugs       [Actif]    │ │
│  │ ♂ Géant des Flandres  │ │
│  └───────────────────────┘ │
│                             │
│                      [+] ←── Cliquez ici pour ajouter
└─────────────────────────────┘
```

**Ce que vous pouvez faire :**
- **Chercher** : Tapez un nom dans la barre en haut
- **Filtrer** : Cliquez sur "Mâles", "Femelles", etc.
- **Ajouter** : Cliquez sur le bouton **+** en bas à droite

### Ajouter un Lapin

1. **Cliquez sur le bouton +**
2. **Remplissez le formulaire :**
   - **Nom** : Obligatoire (exemple : "Caramel")
   - **Sexe** : Cliquez sur Mâle ou Femelle
   - **Race** : Optionnel (exemple : "Bélier")
   - **Couleur** : Optionnel (exemple : "Marron")
   - **Notes** : Optionnel (tout ce que vous voulez noter)

3. **Cliquez sur "Enregistrer"**
4. **Voilà !** Votre lapin apparaît dans la liste

---

## 🎯 LES 5 ONGLETS EN BAS

L'application a **5 onglets** en bas de l'écran :

```
┌──────────┬──────────┬──────────┬──────────┬──────────┐
│    🏠    │    🐰    │    💕    │    📋    │    ⋯     │
│  Accueil │  Lapins  │  Repro   │  Tâches  │   Plus   │
└──────────┴──────────┴──────────┴──────────┴──────────┘
```

1. **🏠 Accueil** : Vue d'ensemble, statistiques
2. **🐰 Lapins** : Liste de tous vos lapins
3. **💕 Reproduction** : Gérer les accouplements (à venir)
4. **📋 Tâches** : Vos tâches quotidiennes (à venir)
5. **⋯ Plus** : Paramètres et infos

**Cliquez sur un onglet** pour changer d'écran !

---

## 💡 ASTUCES PRATIQUES

### Recharger l'Application
Si l'app bug ou se fige :
1. **Secouez votre téléphone** (littéralement !)
2. Un menu apparaît
3. Cliquez sur **"Reload"**

### Voir les Erreurs
Si quelque chose ne marche pas :
1. **Secouez le téléphone**
2. Cliquez sur **"Debug"**
3. Vous verrez les messages d'erreur

### Modifier du Code (Si Vous Osez !)
Si vous voulez apprendre à modifier l'app :
1. Les fichiers à modifier sont dans `src/screens/`
2. Après une modification, l'app se recharge automatiquement
3. Sinon, secouez et cliquez "Reload"

---

## 🆘 PROBLÈMES COURANTS

### "L'app ne s'installe pas"
**Solution :**
1. Vérifiez que le téléphone est bien branché
2. Sur le téléphone, vérifiez que "Débogage USB" est activé
3. Débranchez et rebranchez le câble USB
4. Réessayez la commande `npm run android`

### "Ça prend trop de temps"
**Réponse :** C'est normal ! La première compilation prend 5-10 minutes.
- Prenez un café ☕
- Ne fermez pas PowerShell
- Attendez de voir "BUILD SUCCESSFUL"

### "L'app crash au démarrage"
**Solution :**
1. Dans PowerShell, tapez : `cd c:\Users\GUFO\bunnyapp\BunnyHub`
2. Puis : `npm start -- --reset-cache`
3. Attendez que ça redémarre
4. Réessayez de lancer l'app sur le téléphone

### "Je ne trouve pas le Mode Développeur"
**Cherchez :** "Numéro de build", "Build number", "Version du logiciel"
**Emplacement :** Paramètres → À propos → Information logiciel

---

## 📚 FICHIERS À LIRE

J'ai créé plusieurs documents pour vous aider :

1. **DEMARRAGE.txt** ⭐ - Résumé rapide visuel
2. **GUIDE-TEST.md** ⭐ - Instructions détaillées (celui-ci)
3. **README.md** - Documentation technique complète
4. **COMMANDES.md** - Toutes les commandes PowerShell
5. **RESUME.md** - Résumé de tout ce qui a été créé
6. **ARCHITECTURE.md** - Architecture technique (avancé)

**Commencez par DEMARRAGE.txt !**

---

## 🎓 VOCABULAIRE SIMPLE

- **App** = Application mobile
- **APK** = Fichier d'installation Android
- **Compiler** = Transformer le code en application
- **Build** = Compilation
- **Crash** = L'app se ferme brutalement
- **Debug** = Chercher les erreurs
- **Metro** = Outil qui recharge l'app automatiquement
- **PowerShell** = Terminal Windows pour taper des commandes
- **USB Debugging** = Mode qui permet de tester l'app sur votre téléphone

---

## ✅ CHECKLIST AVANT DE COMMENCER

Avant de tester, vérifiez que :

- [ ] Votre téléphone est **Android** (pas iPhone)
- [ ] Le câble USB fonctionne (pas seulement pour charger)
- [ ] Le Mode Développeur est activé
- [ ] Le Débogage USB est activé
- [ ] Le téléphone est déverrouillé
- [ ] PowerShell est ouvert
- [ ] Vous êtes dans le bon dossier (`BunnyHub`)
- [ ] Vous avez **5-10 minutes** devant vous

---

## 🎉 FÉLICITATIONS !

Si vous avez réussi à lancer l'app sur votre téléphone, **BRAVO !** 🎊

Vous venez de :
- ✅ Configurer un environnement de développement
- ✅ Compiler une application React Native
- ✅ Installer une app sur votre téléphone
- ✅ Utiliser des outils de développeur

**C'est pas mal pour quelqu'un qui n'est pas développeur !** 💪

---

## 📞 BESOIN D'AIDE ?

Si vous êtes bloqué :
1. Lisez **COMMANDES.md** pour les commandes de dépannage
2. Cherchez l'erreur sur Google
3. Vérifiez que toutes les étapes ont été suivies
4. Essayez de redémarrer le téléphone et l'ordinateur

---

## 🚀 ET ENSUITE ?

### Vous Voulez Apprendre à Développer ?

**Ressources gratuites :**
- React Native : https://reactnative.dev/docs/getting-started
- JavaScript : https://developer.mozilla.org/fr/docs/Web/JavaScript
- YouTube : Cherchez "React Native tutorial français"

### Vous Voulez Juste Utiliser l'App ?

**C'est parfait !** L'app fonctionne et vous pouvez :
- Ajouter vos lapins
- Voir les statistiques
- Utiliser l'app hors ligne
- Partager l'APK avec d'autres éleveurs

---

## 🎯 RÉSUMÉ EN 3 ÉTAPES

1. **Préparez le téléphone** (Mode Développeur + USB)
2. **Lancez la commande** (`npm run android`)
3. **Attendez patiemment** (5-10 minutes)

**C'EST TOUT !** 🐰

---

**🐰 BunnyHub - Guide pour Débutant**
*Vous pouvez le faire !* 💪
