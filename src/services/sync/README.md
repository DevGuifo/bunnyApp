# 🔄 Service de Synchronisation

Ce dossier contient tous les fichiers liés à la synchronisation bidirectionnelle entre WatermelonDB et Supabase.

## Structure

```
sync/
├── types.ts              → Types TypeScript pour la synchronisation
├── conflictResolver.ts   → Résolution des conflits
├── syncService.ts        → Service principal de synchronisation
├── autoSync.ts          → Synchronisation automatique en arrière-plan
└── index.ts             → Exports centralisés
```

## Utilisation

### Import des services

```typescript
// Service principal
import { syncAll, syncToCloud, syncFromCloud } from '../services/sync';

// Auto-sync
import { enableAutoSync, disableAutoSync } from '../services/sync/autoSync';

// Hook React
import { useSync } from '../hooks/useSync';
```

## Fonctionnalités

- ✅ Upload des données locales vers Supabase
- ✅ Download des données distantes vers WatermelonDB
- ✅ Gestion automatique des conflits
- ✅ Synchronisation des images
- ✅ Auto-sync périodique
- ✅ Détection de connexion Internet

