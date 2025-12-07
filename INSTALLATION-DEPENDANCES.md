# 📦 INSTALLATION DES DÉPENDANCES NATIVES

Certaines dépendances nécessitent une configuration native supplémentaire.

## Dépendances Installées

✅ **Dépendances npm installées :**
- `@supabase/supabase-js`
- `react-native-config`
- `react-native-fs`
- `@react-native-async-storage/async-storage`
- `@notifee/react-native`
- `react-native-fast-image`
- `react-native-share`
- `yup`
- `zod`

## Configuration Native Requise

### 1. react-native-config

**Android :** Ajoutez dans `android/app/build.gradle` (avant `apply plugin: "com.android.application"`) :
```gradle
apply from: project(':react-native-config').projectDir.getPath() + "/dotenv.gradle"
```

**iOS :**
```bash
cd ios && pod install && cd ..
```

### 2. @notifee/react-native

**Android :** Configuration automatique via autolinking  
**iOS :**
```bash
cd ios && pod install && cd ..
```

### 3. react-native-fast-image

**Android :** Configuration automatique  
**iOS :**
```bash
cd ios && pod install && cd ..
```

### 4. react-native-share

**Android :** Configuration automatique  
**iOS :**
```bash
cd ios && pod install && cd ..
```

### 5. react-native-fs

**Android :** Configuration automatique  
**iOS :**
```bash
cd ios && pod install && cd ..
```

## Optionnel : react-native-image-resizer

Pour activer la compression d'images, installez :
```bash
npm install react-native-image-resizer --legacy-peer-deps
cd ios && pod install && cd ..
```

Puis décommentez le code dans `src/services/images/imageService.ts`.

---

**Note:** Après l'installation, rebuild l'application :
```bash
npm run android
# ou
npm run ios
```

