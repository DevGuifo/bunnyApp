# 🔧 CONFIGURATION PERMANENTE ANDROID_HOME

Pour que les variables Android soient disponibles dans tous vos terminaux, ajoutez-les à votre `~/.bashrc`.

---

## 📝 MÉTHODE 1 : Ajout Manuel

Ouvrez `~/.bashrc` dans un éditeur :
```bash
nano ~/.bashrc
```

Ajoutez ces lignes à la fin du fichier :
```bash
# Configuration Android SDK
export ANDROID_HOME=/home/guifo/Android/Sdk
export ANDROID_SDK_ROOT=$ANDROID_HOME
export PATH=$PATH:$ANDROID_HOME/platform-tools
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/emulator
```

Sauvegardez et rechargez :
```bash
source ~/.bashrc
```

---

## 📝 MÉTHODE 2 : Script Automatique

Exécutez cette commande pour ajouter automatiquement :
```bash
cat >> ~/.bashrc << 'EOF'

# Configuration Android SDK pour BunnyHub
export ANDROID_HOME=/home/guifo/Android/Sdk
export ANDROID_SDK_ROOT=$ANDROID_HOME
export PATH=$PATH:$ANDROID_HOME/platform-tools
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/emulator
EOF

source ~/.bashrc
```

---

## ✅ VÉRIFICATION

Après configuration, vérifiez :

```bash
# Vérifier ANDROID_HOME
echo $ANDROID_HOME
# Doit afficher: /home/guifo/Android/Sdk

# Vérifier ADB
adb version
# Doit afficher la version d'ADB

# Vérifier les appareils
adb devices
# Doit lister les appareils connectés
```

---

## 🚀 REBUILD L'APPLICATION

Une fois configuré :

```bash
cd /home/guifo/Bureau/BunnyHub

# Nettoyer
cd android && ./gradlew clean && cd ..

# Lancer
npm run android
```

---

**Note :** Le fichier `android/local.properties` est déjà créé avec le bon chemin SDK.

