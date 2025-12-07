# 📦 GUIDE D'INSTALLATION DE NODE.JS ET DES DÉPENDANCES

Ce guide vous explique comment installer Node.js et toutes les dépendances nécessaires pour BunnyHub.

---

## 🔧 ÉTAPE 1 : INSTALLER NODE.JS

### Option A : Installation via le Gestionnaire de Paquets (Simple)

Ouvrez un terminal et exécutez :

```bash
sudo apt update
sudo apt install -y nodejs npm
```

**Vérification :**
```bash
node --version
npm --version
```

**Note:** Cette méthode installe souvent une version plus ancienne de Node.js. Si vous obtenez une version < 20, utilisez l'Option B.

---

### Option B : Installation via NodeSource (Version Récente - Recommandé)

Cette méthode installe Node.js version 20 (LTS) :

```bash
# Télécharger et exécuter le script d'installation NodeSource
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -

# Installer Node.js
sudo apt install -y nodejs
```

**Vérification :**
```bash
node --version  # Devrait afficher v20.x.x
npm --version
```

---

### Option C : Installation via NVM (Node Version Manager)

NVM permet de gérer plusieurs versions de Node.js :

```bash
# Installer NVM
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Recharger le shell
source ~/.bashrc

# Installer Node.js 20
nvm install 20
nvm use 20

# Vérifier
node --version
```

---

## 📦 ÉTAPE 2 : INSTALLER LES DÉPENDANCES BUNNYHUB

Une fois Node.js installé, allez dans le dossier du projet et exécutez :

### Méthode Automatique (Recommandé)

```bash
cd /home/guifo/Bureau/BunnyHub
bash install-nodejs.sh
```

Ce script :
- ✅ Vérifie que Node.js est installé
- ✅ Installe toutes les dépendances nécessaires
- ✅ Configure l'environnement

### Méthode Manuelle

```bash
cd /home/guifo/Bureau/BunnyHub

# Installer les dépendances Supabase
npm install @supabase/supabase-js

# Installer react-native-config (pour les variables d'environnement)
npm install react-native-config

# Installer react-native-fs (pour la gestion des fichiers)
npm install react-native-fs
```

---

## ✅ VÉRIFICATION

Pour vérifier que tout est installé correctement :

```bash
# Vérifier Node.js
node --version  # Doit afficher v20.x.x ou supérieur

# Vérifier npm
npm --version

# Vérifier les dépendances installées
npm list @supabase/supabase-js
npm list react-native-config
npm list react-native-fs
```

---

## 🐛 DÉPANNAGE

### Erreur "sudo: a terminal is required"

Si vous obtenez cette erreur, c'est que vous devez exécuter les commandes dans un terminal interactif, pas via un script automatisé.

**Solution :** Ouvrez un terminal (Ctrl+Alt+T) et exécutez les commandes manuellement.

---

### Erreur "E: Unable to locate package nodejs"

Si cette erreur apparaît, mettez à jour la liste des paquets :

```bash
sudo apt update
sudo apt install -y nodejs npm
```

---

### Version de Node.js trop ancienne

Si vous avez Node.js < 20, utilisez l'Option B (NodeSource) ou l'Option C (NVM) ci-dessus.

---

### Erreur "npm: command not found"

Si npm n'est pas installé :

```bash
sudo apt install -y npm
```

---

### Erreur lors de l'installation des dépendances

Si vous avez des erreurs lors de `npm install` :

1. **Nettoyer le cache npm :**
   ```bash
   npm cache clean --force
   ```

2. **Supprimer node_modules et réinstaller :**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **Vérifier les permissions :**
   ```bash
   sudo chown -R $USER:$USER node_modules
   ```

---

## 📝 PROCHAINES ÉTAPES

Une fois Node.js et les dépendances installés :

1. ✅ Créez le fichier `.env` avec vos clés Supabase
2. ✅ Suivez le guide `SUPABASE-SETUP.md` pour configurer Supabase
3. ✅ Redémarrez le serveur Metro : `npm start -- --reset-cache`

---

## 🔗 RESSOURCES

- [Node.js Official Website](https://nodejs.org/)
- [NodeSource Installation Guide](https://github.com/nodesource/distributions)
- [NVM GitHub](https://github.com/nvm-sh/nvm)

---

**Besoin d'aide ?** Consultez `RESUME-INSTALLATION.md` pour un aperçu complet.

