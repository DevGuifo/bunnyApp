#!/bin/bash

# Script d'installation de Node.js et des dépendances BunnyHub
# Exécutez ce script avec: bash install-nodejs.sh

echo "🚀 Installation de Node.js et des dépendances BunnyHub"
echo ""

# Vérifier si Node.js est déjà installé
if command -v node &> /dev/null; then
    NODE_VERSION=$(node -v)
    echo "✅ Node.js est déjà installé: $NODE_VERSION"
    
    # Vérifier la version
    NODE_MAJOR=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
    if [ "$NODE_MAJOR" -lt 20 ]; then
        echo "⚠️  Version Node.js trop ancienne. Version 20+ requise."
        echo "   Veuillez mettre à jour Node.js."
        exit 1
    fi
else
    echo "📦 Installation de Node.js..."
    echo ""
    echo "Méthode 1: Installation via le gestionnaire de paquets (recommandé)"
    echo "Exécutez ces commandes dans votre terminal:"
    echo ""
    echo "  sudo apt update"
    echo "  sudo apt install -y nodejs npm"
    echo ""
    echo "Méthode 2: Installation via NodeSource (version plus récente)"
    echo "Exécutez ces commandes:"
    echo ""
    echo "  curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -"
    echo "  sudo apt install -y nodejs"
    echo ""
    echo "Méthode 3: Installation via NVM (Node Version Manager)"
    echo "Exécutez ces commandes:"
    echo ""
    echo "  curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash"
    echo "  source ~/.bashrc"
    echo "  nvm install 20"
    echo "  nvm use 20"
    echo ""
    echo "Après l'installation, relancez ce script."
    exit 1
fi

# Vérifier npm
if ! command -v npm &> /dev/null; then
    echo "❌ npm n'est pas installé. Installation..."
    sudo apt install -y npm
fi

echo "✅ npm $(npm -v) détecté"
echo ""

# Aller dans le dossier du projet
cd "$(dirname "$0")"

echo "📦 Installation des dépendances npm..."
echo ""

# Installer les dépendances principales
echo "  → @supabase/supabase-js"
npm install @supabase/supabase-js

echo ""
echo "  → react-native-config"
npm install react-native-config

echo ""
echo "  → react-native-fs"
npm install react-native-fs

echo ""
echo "✅ Toutes les dépendances sont installées !"
echo ""
echo "📝 Prochaines étapes:"
echo "   1. Créez un fichier .env avec vos clés Supabase"
echo "   2. Suivez le guide SUPABASE-SETUP.md pour configurer Supabase"
echo "   3. Redémarrez le serveur Metro: npm start -- --reset-cache"

