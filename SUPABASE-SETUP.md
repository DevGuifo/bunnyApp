# 🚀 GUIDE DE CONFIGURATION SUPABASE

Ce guide vous explique comment configurer Supabase pour l'application BunnyHub.

---

## 📋 ÉTAPES DE CONFIGURATION

### 1. Créer un Projet Supabase

1. Allez sur [https://app.supabase.com](https://app.supabase.com)
2. Cliquez sur **"New Project"**
3. Remplissez les informations :
   - **Name:** `bunnyhub` (ou le nom de votre choix)
   - **Database Password:** Choisissez un mot de passe fort (⚠️ **SAUVEGARDEZ-LE**)
   - **Region:** Choisissez la région la plus proche de vos utilisateurs
4. Cliquez sur **"Create new project"**
5. Attendez 2-3 minutes que le projet soit créé

---

### 2. Récupérer les Clés d'API

1. Dans votre projet Supabase, allez dans **Settings** → **API**
2. Vous verrez :
   - **Project URL** : `https://xxxxx.supabase.co`
   - **anon public key** : Une longue chaîne de caractères
3. **Copiez ces deux valeurs** (vous en aurez besoin pour le fichier `.env`)

---

### 3. Configurer les Variables d'Environnement

1. Dans le dossier racine du projet, créez un fichier `.env` :
   ```bash
   cp .env.example .env
   ```

2. Ouvrez le fichier `.env` et remplissez avec vos valeurs :
   ```env
   SUPABASE_URL=https://xxxxx.supabase.co
   SUPABASE_ANON_KEY=votre-cle-anon-publique
   ```

3. ⚠️ **IMPORTANT:** Ne commitez JAMAIS le fichier `.env` dans Git !
   Il est déjà dans `.gitignore`

---

### 4. Créer les Tables dans Supabase

Vous devez créer les tables dans la base de données Supabase. 

#### Option A : Via l'Interface SQL Editor

1. Dans Supabase, allez dans **SQL Editor**
2. Cliquez sur **"New query"**
3. Copiez-collez le script SQL suivant :

```sql
-- Activer les extensions nécessaires
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Table: rabbits
CREATE TABLE IF NOT EXISTS public.rabbits (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    sex TEXT NOT NULL CHECK (sex IN ('male', 'female')),
    breed TEXT,
    color TEXT,
    birth_date DATE,
    acquisition_date DATE,
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'sold', 'dead', 'retired')),
    photo_uri TEXT,
    photo_url TEXT,
    mother_id UUID REFERENCES public.rabbits(id) ON DELETE SET NULL,
    father_id UUID REFERENCES public.rabbits(id) ON DELETE SET NULL,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: matings
CREATE TABLE IF NOT EXISTS public.matings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    male_id UUID NOT NULL REFERENCES public.rabbits(id) ON DELETE CASCADE,
    female_id UUID NOT NULL REFERENCES public.rabbits(id) ON DELETE CASCADE,
    mating_date DATE NOT NULL,
    expected_birth_date DATE NOT NULL,
    actual_birth_date DATE,
    status TEXT NOT NULL DEFAULT 'planned' CHECK (status IN ('planned', 'pregnant', 'completed', 'failed')),
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: litters
CREATE TABLE IF NOT EXISTS public.litters (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    mating_id UUID NOT NULL REFERENCES public.matings(id) ON DELETE CASCADE,
    birth_date DATE NOT NULL,
    total_born INTEGER NOT NULL DEFAULT 0,
    alive_count INTEGER NOT NULL DEFAULT 0,
    dead_count INTEGER NOT NULL DEFAULT 0,
    weaning_date DATE,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: tasks
CREATE TABLE IF NOT EXISTS public.tasks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    task_type TEXT NOT NULL CHECK (task_type IN ('feeding', 'cleaning', 'treatment', 'vaccination', 'other')),
    due_date DATE NOT NULL,
    priority TEXT NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'cancelled')),
    recurrence TEXT NOT NULL DEFAULT 'none' CHECK (recurrence IN ('none', 'daily', 'weekly', 'monthly')),
    rabbit_id UUID REFERENCES public.rabbits(id) ON DELETE SET NULL,
    completed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: events
CREATE TABLE IF NOT EXISTS public.events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    rabbit_id UUID NOT NULL REFERENCES public.rabbits(id) ON DELETE CASCADE,
    event_type TEXT NOT NULL CHECK (event_type IN ('birth', 'death', 'sale', 'treatment', 'vaccination', 'weight', 'other')),
    event_date DATE NOT NULL,
    description TEXT,
    value TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: goals
CREATE TABLE IF NOT EXISTS public.goals (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    target_value INTEGER NOT NULL DEFAULT 0,
    current_value INTEGER NOT NULL DEFAULT 0,
    goal_type TEXT NOT NULL CHECK (goal_type IN ('rabbit_count', 'reproduction', 'sales', 'other')),
    deadline DATE NOT NULL,
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'completed', 'cancelled')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index pour améliorer les performances
CREATE INDEX IF NOT EXISTS idx_rabbits_user_id ON public.rabbits(user_id);
CREATE INDEX IF NOT EXISTS idx_rabbits_status ON public.rabbits(status);
CREATE INDEX IF NOT EXISTS idx_matings_user_id ON public.matings(user_id);
CREATE INDEX IF NOT EXISTS idx_matings_status ON public.matings(status);
CREATE INDEX IF NOT EXISTS idx_tasks_user_id ON public.tasks(user_id);
CREATE INDEX IF NOT EXISTS idx_tasks_status ON public.tasks(status);
CREATE INDEX IF NOT EXISTS idx_tasks_due_date ON public.tasks(due_date);
CREATE INDEX IF NOT EXISTS idx_events_user_id ON public.events(user_id);
CREATE INDEX IF NOT EXISTS idx_events_rabbit_id ON public.events(rabbit_id);
```

4. Cliquez sur **"Run"** pour exécuter le script

#### Option B : Via les Migrations (Recommandé pour production)

Pour un projet en production, utilisez les migrations Supabase. Voir la [documentation Supabase](https://supabase.com/docs/guides/cli/local-development).

---

### 5. Activer Row Level Security (RLS)

1. Dans **SQL Editor**, exécutez ce script pour activer RLS sur toutes les tables :

```sql
-- Activer RLS sur toutes les tables
ALTER TABLE public.rabbits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.matings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.litters ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.goals ENABLE ROW LEVEL SECURITY;

-- Politiques RLS : Les utilisateurs ne peuvent voir/modifier que leurs propres données
-- Rabbits
CREATE POLICY "Users can view their own rabbits"
    ON public.rabbits FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own rabbits"
    ON public.rabbits FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own rabbits"
    ON public.rabbits FOR UPDATE
    USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own rabbits"
    ON public.rabbits FOR DELETE
    USING (auth.uid() = user_id);

-- Matings (même logique pour les autres tables)
CREATE POLICY "Users can view their own matings"
    ON public.matings FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own matings"
    ON public.matings FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own matings"
    ON public.matings FOR UPDATE
    USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own matings"
    ON public.matings FOR DELETE
    USING (auth.uid() = user_id);

-- Litters
CREATE POLICY "Users can manage their own litters"
    ON public.litters FOR ALL
    USING (auth.uid() = user_id);

-- Tasks
CREATE POLICY "Users can manage their own tasks"
    ON public.tasks FOR ALL
    USING (auth.uid() = user_id);

-- Events
CREATE POLICY "Users can manage their own events"
    ON public.events FOR ALL
    USING (auth.uid() = user_id);

-- Goals
CREATE POLICY "Users can manage their own goals"
    ON public.goals FOR ALL
    USING (auth.uid() = user_id);
```

---

### 6. Créer le Bucket Storage pour les Images

1. Dans Supabase, allez dans **Storage**
2. Cliquez sur **"Create a new bucket"**
3. Configurez :
   - **Name:** `rabbit-photos`
   - **Public bucket:** ✅ **DÉCOCHÉ** (privé pour la sécurité)
   - **File size limit:** `5 MB` (suffisant pour des photos compressées)
   - **Allowed MIME types:** `image/jpeg, image/png`
4. Cliquez sur **"Create bucket"**

5. Configurez les politiques de Storage (dans **Storage** → **Policies** → `rabbit-photos`) :

```sql
-- Les utilisateurs peuvent uploader leurs propres images
CREATE POLICY "Users can upload their own images"
    ON storage.objects FOR INSERT
    WITH CHECK (
        bucket_id = 'rabbit-photos' AND
        auth.uid()::text = (storage.foldername(name))[1]
    );

-- Les utilisateurs peuvent voir leurs propres images
CREATE POLICY "Users can view their own images"
    ON storage.objects FOR SELECT
    USING (
        bucket_id = 'rabbit-photos' AND
        auth.uid()::text = (storage.foldername(name))[1]
    );

-- Les utilisateurs peuvent supprimer leurs propres images
CREATE POLICY "Users can delete their own images"
    ON storage.objects FOR DELETE
    USING (
        bucket_id = 'rabbit-photos' AND
        auth.uid()::text = (storage.foldername(name))[1]
    );
```

---

### 7. Installer les Dépendances React Native

Pour que les variables d'environnement fonctionnent dans React Native, vous devez installer `react-native-config` :

```bash
npm install react-native-config
# ou
yarn add react-native-config
```

Puis suivez les instructions de configuration pour Android et iOS dans la [documentation react-native-config](https://github.com/lugg/react-native-config).

---

## ✅ VÉRIFICATION

Pour vérifier que tout fonctionne :

1. Vérifiez que le fichier `.env` existe et contient vos clés
2. Vérifiez que les tables sont créées dans Supabase (onglet **Table Editor**)
3. Vérifiez que le bucket `rabbit-photos` existe dans **Storage**
4. Testez la connexion dans l'application

---

## 🐛 DÉPANNAGE

### Erreur "Supabase URL or ANON KEY missing"
- Vérifiez que le fichier `.env` existe
- Vérifiez que les variables sont bien nommées (`SUPABASE_URL` et `SUPABASE_ANON_KEY`)
- Redémarrez le serveur Metro (`npm start -- --reset-cache`)

### Erreur de connexion à Supabase
- Vérifiez que l'URL et la clé sont correctes
- Vérifiez votre connexion internet
- Vérifiez que le projet Supabase est actif

### Erreur "Row Level Security policy violation"
- Vérifiez que RLS est activé et que les politiques sont créées
- Vérifiez que l'utilisateur est bien authentifié

---

## 📚 RESSOURCES

- [Documentation Supabase](https://supabase.com/docs)
- [Supabase Auth](https://supabase.com/docs/guides/auth)
- [Supabase Storage](https://supabase.com/docs/guides/storage)
- [Row Level Security](https://supabase.com/docs/guides/auth/row-level-security)

---

**Prochaine étape:** Une fois Supabase configuré, vous pouvez implémenter le système de synchronisation !

