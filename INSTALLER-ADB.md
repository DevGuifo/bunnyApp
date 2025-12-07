# 🔧 INSTALLER ADB (Android Debug Bridge)

## ❓ Qu'est-ce que ADB ?

**ADB** (Android Debug Bridge) est un outil qui permet à votre ordinateur de communiquer avec votre téléphone Android. C'est **nécessaire** pour installer l'application BunnyHub sur votre téléphone.

---

## 🎯 MÉTHODE 1 : Via Android Studio (Recommandé)

C'est la méthode la plus simple et la plus complète.

### Étape 1 : Télécharger Android Studio

1. Allez sur : https://developer.android.com/studio
2. Cliquez sur **"Download Android Studio"**
3. Acceptez les conditions
4. Téléchargez le fichier (environ 1 GB)

### Étape 2 : Installer Android Studio

1. **Lancez** le fichier téléchargé
2. Suivez l'assistant d'installation
3. **Acceptez tout** (installation standard)
4. Attendez que l'installation se termine (10-15 minutes)

### Étape 3 : Configurer Android Studio

1. **Lancez Android Studio** la première fois
2. Choisissez **"Standard"** installation
3. Attendez le téléchargement des composants (5-10 minutes)
4. Cliquez sur **"Finish"**

### Étape 4 : Vérifier ADB

1. **Fermez** Android Studio
2. **Ouvrez PowerShell**
3. Tapez cette commande pour ajouter ADB au PATH :

```powershell
# Ajouter ADB au PATH pour cette session
$env:Path += ";$env:LOCALAPPDATA\Android\Sdk\platform-tools"

# Vérifier que ça fonctionne
adb version
```

Si vous voyez la version d'ADB, **c'est bon !** ✅

### Étape 5 : Ajouter ADB au PATH Permanent

Pour ne pas avoir à refaire cette commande à chaque fois :

1. Appuyez sur **Windows + R**
2. Tapez `sysdm.cpl` et appuyez sur **Entrée**
3. Allez dans l'onglet **"Avancé"**
4. Cliquez sur **"Variables d'environnement"**
5. Dans **"Variables système"**, trouvez **"Path"**
6. Cliquez sur **"Modifier"**
7. Cliquez sur **"Nouveau"**
8. Ajoutez : `C:\Users\GUFO\AppData\Local\Android\Sdk\platform-tools`
9. Cliquez **"OK"** partout
10. **Fermez et rouvrez PowerShell**

### Étape 6 : Tester

```powershell
adb version
```

Vous devriez voir quelque chose comme :
```
Android Debug Bridge version 1.0.41
...
```

**C'EST FAIT ! ✅**

---

## 🎯 MÉTHODE 2 : ADB Minimal (Plus Rapide)

Si vous ne voulez pas installer tout Android Studio :

### Étape 1 : Télécharger ADB Minimal

1. Allez sur : https://dl.google.com/android/repository/platform-tools-latest-windows.zip
2. Le téléchargement démarre automatiquement (~10 MB)

### Étape 2 : Extraire

1. **Clic droit** sur le fichier ZIP téléchargé
2. Choisissez **"Extraire tout..."**
3. Extrayez dans : `C:\platform-tools\`

### Étape 3 : Ajouter au PATH

Dans PowerShell :

```powershell
# Ajouter au PATH pour cette session
$env:Path += ";C:\platform-tools"

# Vérifier
adb version
```

### Étape 4 : Rendre Permanent

Comme dans la Méthode 1, Étape 5 :
- Ajoutez `C:\platform-tools` au PATH système

---

## ✅ APRÈS INSTALLATION

### Vérifier ADB

```powershell
adb version
```

### Vérifier le Téléphone

1. **Branchez votre téléphone** en USB
2. **Activez le Débogage USB** sur le téléphone
3. Dans PowerShell :

```powershell
adb devices
```

Vous devriez voir :
```
List of devices attached
ABC123456789    device
```

Si vous voyez `unauthorized`, **acceptez** la demande sur votre téléphone.

---

## 🚀 LANCER L'APPLICATION

Une fois ADB installé :

```powershell
cd c:\Users\GUFO\bunnyapp\BunnyHub
npm run android
```

L'application va se compiler et s'installer sur votre téléphone !

---

## 🆘 PROBLÈMES COURANTS

### "adb n'est toujours pas reconnu"

**Solution :**
1. Fermez **toutes** les fenêtres PowerShell
2. Rouvrez PowerShell
3. Réessayez `adb version`

### "No devices/emulators found"

**Solutions :**
1. Vérifiez que le téléphone est branché
2. Vérifiez que le Débogage USB est activé
3. Sur le téléphone, changez le mode USB en "Transfert de fichiers"
4. Débranchez et rebranchez le câble
5. Tapez `adb kill-server` puis `adb start-server`

### "Device unauthorized"

**Solution :**
- Sur votre téléphone, acceptez la demande "Autoriser le débogage USB"
- Cochez "Toujours autoriser depuis cet ordinateur"

### "ADB version trop ancienne"

**Solution :**
- Téléchargez la dernière version : https://developer.android.com/studio/releases/platform-tools

---

## 📱 ALTERNATIVE : Utiliser un Émulateur

Si vous n'avez pas de téléphone physique :

1. **Ouvrez Android Studio**
2. Allez dans **Tools** → **Device Manager**
3. Cliquez sur **"Create Device"**
4. Choisissez un modèle (ex: Pixel 6)
5. Choisissez une image système (ex: API 34)
6. Cliquez **"Finish"**
7. Lancez l'émulateur
8. Dans PowerShell : `npm run android`

L'app s'installera sur l'émulateur au lieu du téléphone réel.

---

## 🎯 RÉCAPITULATIF RAPIDE

### Pour Installer ADB (Méthode Simple)

1. **Téléchargez** : https://dl.google.com/android/repository/platform-tools-latest-windows.zip
2. **Extrayez** dans `C:\platform-tools\`
3. **Ajoutez au PATH** :
   ```powershell
   $env:Path += ";C:\platform-tools"
   ```
4. **Vérifiez** : `adb version`
5. **Branchez votre téléphone**
6. **Testez** : `adb devices`
7. **Lancez l'app** : `npm run android`

---

## ✅ CHECKLIST

Avant de lancer l'application :

- [ ] ADB est installé (`adb version` fonctionne)
- [ ] Le téléphone est branché en USB
- [ ] Le Débogage USB est activé sur le téléphone
- [ ] `adb devices` montre votre téléphone
- [ ] Vous êtes dans le dossier `BunnyHub`

**Tout est coché ? Lancez `npm run android` !** 🚀

---

**🔧 Guide d'Installation ADB - BunnyHub**
*Créé le 6 décembre 2024*

**Une fois ADB installé, retournez à GUIDE-DEBUTANT.md pour continuer !**
