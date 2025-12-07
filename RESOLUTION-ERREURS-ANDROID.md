# 🔧 RÉSOLUTION DES ERREURS ANDROID

Ce guide résout les erreurs de build Android rencontrées.

---

## ✅ PROBLÈME 1 : SDK Location Not Found

**Erreur :**
```
SDK location not found. Define a valid SDK location with an ANDROID_HOME environment variable or by setting the sdk.dir path in your project's local properties file
```

**Solution :**

Le fichier `android/local.properties` a été créé avec le chemin du SDK :
```properties
sdk.dir=/home/guifo/Android/Sdk
```

✅ **Résolu**

---

## ✅ PROBLÈME 2 : ADB Not Found

**Erreur :**
```
/bin/sh: 1: adb: not found
```

**Solution :**

ADB est installé dans `/home/guifo/Android/Sdk/platform-tools/adb`.

**Pour l'utiliser immédiatement :**
```bash
export ANDROID_HOME=/home/guifo/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

**Pour le rendre permanent :**

Ajoutez ces lignes à votre `~/.bashrc` :
```bash
export ANDROID_HOME=/home/guifo/Android/Sdk
export ANDROID_SDK_ROOT=$ANDROID_HOME
export PATH=$PATH:$ANDROID_HOME/platform-tools
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/emulator
```

Puis rechargez :
```bash
source ~/.bashrc
```

**Ou utilisez le script :**
```bash
source setup-android-env.sh
```

---

## ✅ PROBLÈME 3 : No Emulators Found

**Erreur :**
```
No emulators found as an output of `emulator -list-avds`
```

**Solution :**

Vous avez deux options :

### Option A : Utiliser un Appareil Physique

1. Activez le **Débogage USB** sur votre téléphone Android
2. Connectez-le via USB
3. Autorisez le débogage USB quand demandé
4. Vérifiez la connexion :
   ```bash
   adb devices
   ```

### Option B : Créer un Émulateur

1. Ouvrez Android Studio
2. Allez dans **Tools** → **Device Manager**
3. Cliquez sur **Create Device**
4. Choisissez un appareil (ex: Pixel 5)
5. Téléchargez une image système (ex: Android 13)
6. Créez l'émulateur
7. Démarrez-le depuis Android Studio

---

## 🚀 COMMANDES POUR REBUILD

Une fois les variables configurées :

```bash
# 1. Configurer l'environnement (dans le terminal)
export ANDROID_HOME=/home/guifo/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/platform-tools

# 2. Vérifier ADB
adb devices

# 3. Nettoyer et rebuild
cd /home/guifo/Bureau/BunnyHub
cd android && ./gradlew clean && cd ..

# 4. Lancer l'application
npm run android
```

---

## 📝 VÉRIFICATIONS

### Vérifier le SDK
```bash
ls -la $ANDROID_HOME
```

### Vérifier ADB
```bash
adb version
```

### Vérifier les appareils connectés
```bash
adb devices
```

### Vérifier les émulateurs
```bash
emulator -list-avds
```

---

## 🐛 SI ÇA NE FONCTIONNE TOUJOURS PAS

1. **Vérifiez que le SDK est complet :**
   - Ouvrez Android Studio
   - Allez dans **Tools** → **SDK Manager**
   - Installez les composants manquants :
     - Android SDK Platform-Tools
     - Android SDK Build-Tools
     - Android SDK Platform (API 34)

2. **Vérifiez les permissions :**
   ```bash
   chmod +x /home/guifo/Android/Sdk/platform-tools/adb
   ```

3. **Redémarrez le serveur ADB :**
   ```bash
   adb kill-server
   adb start-server
   ```

4. **Vérifiez le fichier local.properties :**
   ```bash
   cat android/local.properties
   ```
   Doit contenir : `sdk.dir=/home/guifo/Android/Sdk`

---

## ✅ RÉSUMÉ

- ✅ `local.properties` créé avec le bon chemin
- ✅ Script `setup-android-env.sh` créé
- ⚠️  Configurez ANDROID_HOME dans votre terminal ou ~/.bashrc
- ⚠️  Connectez un appareil ou créez un émulateur

**Prochaine étape :** Configurez ANDROID_HOME et relancez le build !

