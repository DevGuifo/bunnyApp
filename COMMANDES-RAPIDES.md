# ⚡ COMMANDES RAPIDES BUNNYHUB

## 🔧 Configuration Environnement

### Configurer ANDROID_HOME (Session actuelle)
```bash
export ANDROID_HOME=/home/guifo/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

### Configurer ANDROID_HOME (Permanent)
```bash
echo 'export ANDROID_HOME=/home/guifo/Android/Sdk' >> ~/.bashrc
echo 'export PATH=$PATH:$ANDROID_HOME/platform-tools' >> ~/.bashrc
source ~/.bashrc
```

---

## 🚀 Développement

### Démarrer le serveur Metro
```bash
npm start
```

### Build et lancer sur Android
```bash
npm run android
```

### Nettoyer le build Android
```bash
cd android && ./gradlew clean && cd ..
```

### Vérifier les appareils connectés
```bash
adb devices
```

### Redémarrer ADB
```bash
adb kill-server && adb start-server
```

---

## 📦 Gestion des Dépendances

### Installer toutes les dépendances
```bash
npm install --legacy-peer-deps
```

### Mettre à jour les dépendances
```bash
npm update --legacy-peer-deps
```

### Nettoyer le cache npm
```bash
npm cache clean --force
```

---

## 🧪 Tests

### Lancer les tests
```bash
npm test
```

### Lancer les tests en mode watch
```bash
npm test -- --watch
```

---

## 🔍 Debug

### Voir les logs Android
```bash
adb logcat | grep -i bunnyhub
```

### Voir tous les logs
```bash
adb logcat
```

### Exporter les logs
```bash
adb logcat > logs.txt
```

---

## 🗑️ Nettoyage

### Nettoyer node_modules
```bash
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

### Nettoyer le build Android
```bash
cd android
./gradlew clean
cd ..
```

### Nettoyer le cache Metro
```bash
npm start -- --reset-cache
```

---

## 📱 Appareils

### Lister les appareils
```bash
adb devices
```

### Lister les émulateurs
```bash
emulator -list-avds
```

### Démarrer un émulateur
```bash
emulator -avd NomDeLEmulateur
```

---

## 🔄 Synchronisation Git

### Voir le statut
```bash
git status
```

### Ajouter tous les fichiers
```bash
git add .
```

### Commit
```bash
git commit -m "Votre message"
```

### Push vers GitHub
```bash
git push -u origin main
```

---

**Astuce :** Créez des alias dans `~/.bashrc` pour ces commandes fréquentes !

