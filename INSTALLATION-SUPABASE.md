# 📦 INSTALLATION DES DÉPENDANCES SUPABASE

Ce guide vous explique comment installer les dépendances nécessaires pour Supabase.

---

## 🔧 ÉTAPE 1 : Installer la Dépendance Supabase

Exécutez cette commande dans le terminal, à la racine du projet :

```bash
npm install @supabase/supabase-js
```

Ou si vous utilisez Yarn :

```bash
yarn add @supabase/supabase-js
```

---

## 🔧 ÉTAPE 2 : Installer react-native-config (Pour les Variables d'Environnement)

React Native ne supporte pas nativement les fichiers `.env`. Vous devez installer `react-native-config` :

```bash
npm install react-native-config
```

Ou avec Yarn :

```bash
yarn add react-native-config
```

### Configuration Android

1. Ajoutez dans `android/app/build.gradle` (avant `apply plugin: "com.android.application"`) :

```gradle
apply from: project(':react-native-config').projectDir.getPath() + "/dotenv.gradle"
```

2. Redémarrez le serveur Metro et rebuild l'app Android.

### Configuration iOS

1. Installez les pods :
```bash
cd ios && pod install && cd ..
```

2. Redémarrez le serveur Metro et rebuild l'app iOS.

**Documentation complète:** [react-native-config GitHub](https://github.com/lugg/react-native-config)

---

## 🔧 ÉTAPE 3 : Créer le Fichier .env

1. Créez un fichier `.env` à la racine du projet (à côté de `package.json`)

2. Ajoutez vos clés Supabase :

```env
SUPABASE_URL=https://votre-projet.supabase.co
SUPABASE_ANON_KEY=votre-cle-anon-publique
```

3. ⚠️ **IMPORTANT:** Le fichier `.env` est déjà dans `.gitignore`, ne le commitez JAMAIS !

---

## 🔧 ÉTAPE 4 : Modifier le Client Supabase pour Utiliser react-native-config

Une fois `react-native-config` installé, modifiez `src/services/supabase/client.ts` :

**Remplacez :**
```typescript
const SUPABASE_URL = process.env.SUPABASE_URL || '';
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY || '';
```

**Par :**
```typescript
import Config from 'react-native-config';

const SUPABASE_URL = Config.SUPABASE_URL || '';
const SUPABASE_ANON_KEY = Config.SUPABASE_ANON_KEY || '';
```

---

## ✅ VÉRIFICATION

Pour vérifier que tout est installé correctement :

1. Vérifiez que `@supabase/supabase-js` est dans `package.json`
2. Vérifiez que `react-native-config` est dans `package.json`
3. Vérifiez que le fichier `.env` existe avec vos clés
4. Redémarrez le serveur Metro : `npm start -- --reset-cache`
5. Rebuild l'application : `npm run android` ou `npm run ios`

---

## 🐛 DÉPANNAGE

### Erreur "Module not found: react-native-config"
- Vérifiez que vous avez bien installé le package
- Redémarrez le serveur Metro
- Rebuild l'application complètement

### Les variables d'environnement ne sont pas chargées
- Vérifiez que le fichier `.env` est à la racine du projet
- Vérifiez que vous avez bien modifié `client.ts` pour utiliser `Config` au lieu de `process.env`
- Redémarrez le serveur Metro avec `--reset-cache`

---

**Prochaine étape:** Suivez le guide `SUPABASE-SETUP.md` pour configurer votre projet Supabase !

