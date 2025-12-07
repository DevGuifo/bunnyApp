# 🔄 GUIDE DE SYNCHRONISATION BUNNYHUB

Ce guide explique comment utiliser le système de synchronisation bidirectionnelle entre WatermelonDB (local) et Supabase (cloud).

---

## 📋 FONCTIONNEMENT

Le système de synchronisation permet de :

1. **Upload (Local → Cloud)** : Envoyer les données locales non synchronisées vers Supabase
2. **Download (Cloud → Local)** : Télécharger les données distantes vers WatermelonDB
3. **Gestion des conflits** : Résoudre automatiquement les conflits entre versions locales et distantes
4. **Synchronisation automatique** : Sync périodique en arrière-plan

---

## 🚀 UTILISATION DE BASE

### Dans un Composant React

```tsx
import { useSync } from '../hooks/useSync';

function MyComponent() {
  const { isSyncing, syncAll, error, lastSync } = useSync();

  const handleSync = async () => {
    try {
      const result = await syncAll();
      console.log('Sync terminée:', result);
      // result.upload.synced = nombre d'enregistrements uploadés
      // result.download.synced = nombre d'enregistrements téléchargés
    } catch (error) {
      console.error('Erreur sync:', error);
    }
  };

  return (
    <View>
      <Button 
        onPress={handleSync} 
        disabled={isSyncing}
        title={isSyncing ? 'Synchronisation...' : 'Synchroniser'}
      />
      {error && <Text>Erreur: {error}</Text>}
      {lastSync && <Text>Dernière sync: {lastSync.toLocaleString()}</Text>}
    </View>
  );
}
```

### Synchronisation Manuelle

```tsx
import { syncAll, syncToCloud, syncFromCloud } from '../services/sync';

// Synchronisation complète (upload + download)
const result = await syncAll();

// Upload uniquement (local → cloud)
const uploadResult = await syncToCloud();

// Download uniquement (cloud → local)
const downloadResult = await syncFromCloud();
```

---

## ⚙️ SYNCHRONISATION AUTOMATIQUE

Pour activer la synchronisation automatique en arrière-plan :

```tsx
import { enableAutoSync, disableAutoSync } from '../services/sync/autoSync';
import { useEffect } from 'react';

function App() {
  useEffect(() => {
    // Activer l'auto-sync au démarrage (toutes les 5 minutes)
    enableAutoSync(5);

    // Nettoyer à la fermeture
    return () => {
      disableAutoSync();
    };
  }, []);

  return <YourApp />;
}
```

**Fonctionnalités de l'auto-sync :**
- ✅ Sync au démarrage de l'app (si connecté)
- ✅ Sync périodique toutes les X minutes (configurable)
- ✅ Sync automatique lors du retour de connexion Internet

---

## 🔧 CONFIGURATION

### Vérifier l'État de Synchronisation

Chaque enregistrement dans WatermelonDB a un champ `is_synced` :
- `false` ou `0` : Non synchronisé, sera uploadé lors de la prochaine sync
- `true` ou `1` : Synchronisé avec Supabase

### Marquer un Enregistrement comme Non Synchronisé

Si vous voulez forcer la re-synchronisation d'un enregistrement :

```tsx
import { database } from '../database';

await database.write(async () => {
  await rabbit.update((r) => {
    r.isSynced = false;
  });
});
```

---

## 🖼️ SYNCHRONISATION DES IMAGES

Les images de lapins sont automatiquement synchronisées :

1. **Upload** : Quand un lapin avec `photoUri` local est synchronisé, l'image est uploadée vers Supabase Storage
2. **Download** : Les URLs d'images distantes sont stockées dans `photoUrl`

**Note:** Les images sont compressées avant l'upload pour optimiser la bande passante.

---

## ⚠️ GESTION DES CONFLITS

Le système utilise la stratégie **"Last Write Wins"** par défaut :

- Si la version distante est plus récente → elle remplace la version locale
- Si la version locale est plus récente → elle remplace la version distante

**Stratégies disponibles :**
- `local_wins` : Toujours privilégier la version locale
- `remote_wins` : Toujours privilégier la version distante
- `merge` : Fusion intelligente des deux versions

Pour changer la stratégie, modifiez `src/services/sync/conflictResolver.ts`.

---

## 📊 RÉSULTATS DE SYNCHRONISATION

Le résultat de synchronisation contient :

```typescript
interface SyncResult {
  success: boolean;           // true si la sync s'est bien passée
  synced: number;            // Nombre d'enregistrements synchronisés
  failed: number;             // Nombre d'échecs
  errors: Array<{            // Liste des erreurs détaillées
    table: string;
    recordId: string;
    error: string;
  }>;
}
```

**Exemple d'utilisation :**

```tsx
const result = await syncAll();

console.log(`Upload: ${result.upload.synced} synchronisés`);
console.log(`Download: ${result.download.synced} synchronisés`);

if (result.upload.failed > 0) {
  console.error('Erreurs upload:', result.upload.errors);
}
```

---

## 🐛 DÉPANNAGE

### La synchronisation ne fonctionne pas

1. **Vérifiez la connexion Internet**
   ```tsx
   import NetInfo from '@react-native-community/netinfo';
   const state = await NetInfo.fetch();
   console.log('Connecté:', state.isConnected);
   ```

2. **Vérifiez l'authentification Supabase**
   ```tsx
   import { getCurrentUser } from '../services/supabase/auth';
   const user = await getCurrentUser();
   console.log('Utilisateur:', user?.id);
   ```

3. **Vérifiez les variables d'environnement**
   - Le fichier `.env` existe-t-il ?
   - `SUPABASE_URL` et `SUPABASE_ANON_KEY` sont-ils définis ?

### Erreur "User not authenticated"

L'utilisateur doit être connecté à Supabase pour synchroniser. Implémentez l'authentification d'abord.

### Les images ne se synchronisent pas

- Vérifiez que le bucket `rabbit-photos` existe dans Supabase Storage
- Vérifiez les permissions du bucket
- Vérifiez que `react-native-fs` est installé

### Conflits non résolus

Si vous avez des conflits fréquents, envisagez :
- D'augmenter la fréquence de synchronisation
- De changer la stratégie de résolution de conflits
- D'implémenter une résolution manuelle des conflits

---

## 📝 NOTES IMPORTANTES

1. **Mode Offline-First** : L'application fonctionne d'abord en local. La synchronisation est optionnelle.

2. **Performance** : La synchronisation peut prendre du temps avec beaucoup de données. Utilisez des indicateurs de progression.

3. **Sécurité** : Les données sont synchronisées uniquement pour l'utilisateur connecté (Row Level Security activé).

4. **Images** : Les images sont uploadées séparément et peuvent prendre plus de temps.

---

## 🔗 RESSOURCES

- [Documentation Supabase](https://supabase.com/docs)
- [WatermelonDB Sync](https://watermelondb.dev/docs/Sync)
- [React Native NetInfo](https://github.com/react-native-netinfo/react-native-netinfo)

---

**Prochaine étape:** Intégrez la synchronisation dans votre application avec `useSync()` !

