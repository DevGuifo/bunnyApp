#!/bin/bash

# Script de configuration de l'environnement Android pour BunnyHub
# Exécutez ce script avec: source setup-android-env.sh

echo "🔧 Configuration de l'environnement Android..."

# Définir ANDROID_HOME
export ANDROID_HOME=/home/guifo/Android/Sdk
export ANDROID_SDK_ROOT=$ANDROID_HOME

# Ajouter les outils Android au PATH
export PATH=$PATH:$ANDROID_HOME/platform-tools
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/emulator

echo "✅ ANDROID_HOME défini: $ANDROID_HOME"
echo "✅ PATH mis à jour"

# Vérifier ADB
if [ -f "$ANDROID_HOME/platform-tools/adb" ]; then
    echo "✅ ADB trouvé: $ANDROID_HOME/platform-tools/adb"
    adb version
else
    echo "⚠️  ADB non trouvé. Vérifiez l'installation du SDK."
fi

echo ""
echo "📝 Pour rendre ces variables permanentes, ajoutez à ~/.bashrc :"
echo "   export ANDROID_HOME=/home/guifo/Android/Sdk"
echo "   export ANDROID_SDK_ROOT=\$ANDROID_HOME"
echo "   export PATH=\$PATH:\$ANDROID_HOME/platform-tools"
echo "   export PATH=\$PATH:\$ANDROID_HOME/tools"
echo "   export PATH=\$PATH:\$ANDROID_HOME/emulator"

