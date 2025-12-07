#!/bin/bash

# Script d'installation des dépendances BunnyHub
# Exécutez ce script avec: bash install-dependencies.sh

echo "🚀 Installation des dépendances BunnyHub..."
echo ""

# Vérifier que Node.js est installé
if ! command -v node &> /dev/null; then
    echo "❌ Node.js n'est pas installé."
    echo "   Installez Node.js depuis https://nodejs.org/ (version 20 ou supérieure)"
    exit 1
fi

# Vérifier la version de Node.js
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 20 ]; then
    echo "❌ Node.js version 20 ou supérieure requise. Version actuelle: $(node -v)"
    exit 1
fi

echo "✅ Node.js $(node -v) détecté"
echo ""

# Installer les dépendances principales
echo "📦 Installation de @supabase/supabase-js..."
npm install @supabase/supabase-js

echo ""
echo "📦 Installation de react-native-config..."
npm install react-native-config

echo ""
echo "✅ Toutes les dépendances sont installées !"
echo ""
echo "📝 Prochaines étapes:"
echo "   1. Créez un fichier .env avec vos clés Supabase"
echo "   2. Suivez le guide SUPABASE-SETUP.md pour configurer Supabase"
echo "   3. Redémarrez le serveur Metro: npm start -- --reset-cache"

