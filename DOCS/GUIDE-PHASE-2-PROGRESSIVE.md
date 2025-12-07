# 📝 Guide Reprise Phase 2 - Approche Progressive

**Date :** 6 décembre 2025  
**Objectif :** Implémenter Phase 2 par étapes testables

---

## 🎯 STRATÉGIE : BABY STEPS

Contrairement à la tentative précédente où nous avons créé 2 écrans complets d'un coup (RabbitDetailScreen + EditRabbitScreen + navigation), nous allons procéder par étapes minuscules, en testant CHAQUE modification avant de passer à la suivante.

---

## ✅ ÉTAT ACTUEL (Phase 1 Stable)

- Dashboard fonctionnel ✅
- Liste des lapins fonctionnelle ✅
- Ajout de lapins fonctionnel ✅
- Navigation de base fonctionnelle ✅
- 5 lapins de démo en base ✅

**Code source fonctionnel :** Phase 1 100% stable

---

## 📋 PHASE 2 - PLAN DÉTAILLÉ PAR ÉTAPES

### ÉTAPE 1 : Écran de détails minimal (Version 1)

**Objectif :** Afficher seulement le nom du lapin

**Tâches :**
1. Créer `src/screens/RabbitDetailScreen.js` **MINIMAL** (30 lignes)
2. Ajouter route dans `src/navigation/index.js`
3. Tester que la navigation fonctionne
4. **TEST : Cliquer sur un lapin → voir son nom**

**Code minimal RabbitDetailScreen v1 :**
```javascript
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const RabbitDetailScreen = ({ route }) => {
  const { rabbitId } = route.params;
  
  return (
    <View style={styles.container}>
      <Text style={styles.title}>ID: {rabbitId}</Text>
      <Text>Écran de détails minimal</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});

export default RabbitDetailScreen;
```

**SI OK → Passer à Étape 2**  
**SI KO → Debug et ne PAS continuer**

---

### ÉTAPE 2 : Charger les données du lapin

**Objectif :** Afficher les vraies données depuis la base

**Tâches :**
1. Ajouter `useDatabase` hook
2. Charger le lapin par son ID
3. Afficher nom, race, sexe
4. **TEST : Vérifier que les données s'affichent**

**Ajout au RabbitDetailScreen :**
```javascript
import { useDatabase } from '@nozbe/watermelondb/hooks';
import { useState, useEffect } from 'react';

const [rabbit, setRabbit] = useState(null);
const database = useDatabase();

useEffect(() => {
  loadRabbit();
}, []);

const loadRabbit = async () => {
  const rabbitsCollection = database.collections.get('rabbits');
  const rabbitData = await rabbitsCollection.find(rabbitId);
  setRabbit(rabbitData);
};
```

**SI OK → Passer à Étape 3**  
**SI KO → Debug et ne PAS continuer**

---

### ÉTAPE 3 : Ajouter le bouton "Modifier"

**Objectif :** Bouton qui ne fait rien encore, juste l'afficher

**Tâches :**
1. Ajouter un TouchableOpacity "Modifier"
2. **TEST : Le bouton s'affiche**

**SI OK → Passer à Étape 4**

---

### ÉTAPE 4 : Créer écran EditRabbit minimal

**Objectif :** Écran vide avec juste le nom du lapin

**Tâches :**
1. Créer `src/screens/EditRabbitScreen.js` **MINIMAL**
2. Ajouter route dans navigation
3. Connecter le bouton "Modifier"
4. **TEST : Clic sur Modifier → voir écran Edit**

**SI OK → Passer à Étape 5**

---

### ÉTAPE 5 : Formulaire d'édition

**Objectif :** Permettre de modifier seulement le nom

**Tâches :**
1. Ajouter TextInput pour le nom
2. Bouton "Enregistrer"
3. Sauvegarder en base
4. **TEST : Modifier le nom → sauvegarder → voir changement**

**SI OK → Passer à Étape 6**

---

### ÉTAPE 6 : Compléter le formulaire

**Objectif :** Tous les champs modifiables

**Tâches :**
1. Ajouter champs race, sexe, date, couleur, notes
2. **TEST : Modifier plusieurs champs**

**SI OK → Passer à Étape 7**

---

### ÉTAPE 7 : Fonctionnalité Suppression

**Objectif :** Bouton Supprimer avec confirmation

**Tâches :**
1. Ajouter bouton "Supprimer" dans RabbitDetailScreen
2. Dialogue de confirmation
3. Suppression de la base
4. **TEST : Supprimer un lapin**

**SI OK → Phase 2 terminée ! 🎉**

---

## 🔥 RÈGLES D'OR

### 1. UN CHANGEMENT À LA FOIS
Ne JAMAIS modifier plusieurs fichiers sans tester

### 2. TESTER APRÈS CHAQUE MODIFICATION
Recharger l'app (`RR` dans terminal ou secouer le téléphone)

### 3. VÉRIFIER LES LOGS
Toujours regarder les logs après chaque modification :
```powershell
adb logcat -d -v time -s ReactNativeJS | Select-Object -Last 20
```

### 4. SI ERREUR → ROLLBACK IMMÉDIAT
Ne PAS essayer de corriger 10 choses à la fois  
Revenir à la version précédente qui fonctionnait

### 5. UTILISER GIT
Commit après chaque étape réussie :
```powershell
git add .
git commit -m "Phase 2 - Étape X complétée"
```

---

## 🚨 ERREURS À ÉVITER

### ❌ Créer 2 écrans complets d'un coup
→ ✅ Créer 1 écran minimal, tester, puis agrandir

### ❌ Modifier theme + navigation + écrans simultanément
→ ✅ Modifier 1 fichier, tester, puis le suivant

### ❌ Ignorer les erreurs Metro
→ ✅ Corriger IMMÉDIATEMENT toute erreur

### ❌ Utiliser des propriétés qui n'existent pas (theme.typography.sizes.large)
→ ✅ Vérifier que TOUTES les propriétés existent avant de les utiliser

### ❌ Continuer sans tester
→ ✅ TEST après CHAQUE modification

---

## 📊 CHECKLIST ÉTAPE PAR ÉTAPE

- [ ] Étape 1 : Écran minimal (ID seulement)
- [ ] Test 1 : Navigation fonctionne
- [ ] Étape 2 : Charger données lapin
- [ ] Test 2 : Données s'affichent
- [ ] Étape 3 : Bouton Modifier (non fonctionnel)
- [ ] Test 3 : Bouton visible
- [ ] Étape 4 : Écran Edit minimal
- [ ] Test 4 : Navigation vers Edit
- [ ] Étape 5 : Formulaire nom seulement
- [ ] Test 5 : Modification nom fonctionne
- [ ] Étape 6 : Formulaire complet
- [ ] Test 6 : Tous les champs fonctionnent
- [ ] Étape 7 : Suppression
- [ ] Test 7 : Suppression fonctionne

---

## 🛠️ COMMANDES UTILES

### Redémarrer Metro proprement
```powershell
Get-Process | Where-Object {$_.ProcessName -eq "node"} | Stop-Process -Force
cd c:\Users\GUFO\bunnyapp\BunnyHub
npm start -- --reset-cache
```

### Recharger l'app
```powershell
$env:Path += ";C:\platform-tools;C:\Users\GUFO\AppData\Local\Android\Sdk\platform-tools"
adb shell input text "RR"
```

### Voir les logs
```powershell
adb logcat -d -v time -s ReactNativeJS | Select-Object -Last 20
```

### Réinstaller l'app
```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub
npm run android
```

---

## 💡 SI BLOQUÉ

1. **Vérifier que Metro tourne** : Regarder le terminal Metro
2. **Vérifier adb reverse** : `adb reverse tcp:8081 tcp:8081`
3. **Clear Metro cache** : Redémarrer avec `--reset-cache`
4. **Réinstaller l'app** : `npm run android`
5. **Rollback Git** : `git checkout HEAD -- <fichier>`

---

## 🎯 OBJECTIF FINAL PHASE 2

Une fois TOUTES les étapes complétées et testées :

✅ Afficher les détails complets d'un lapin  
✅ Modifier un lapin existant  
✅ Supprimer un lapin  
✅ Navigation fluide entre les écrans  
✅ Aucune erreur dans les logs

**Temps estimé :** 2-3 heures (avec tests rigoureux)

---

**🐰 Patience et rigueur = Succès ! 🐰**
