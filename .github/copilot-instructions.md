<!--
Guidance for AI coding agents working on BunnyHub
Keep this concise and specific to the repository layout, conventions and workflows.
-->
# Copilot instructions for BunnyHub

Purpose
- Help contributors and AI agents be productive quickly by documenting the app architecture, developer workflows, and repo-specific conventions.

Big picture
- Mobile React Native app (entry: `App.tsx`).
- Local-first data: `WatermelonDB` configured under `src/database/` (models in `src/database/models`, schemas in `src/database/schemas`).
- UI/navigation: `src/navigation/` (root navigator in `src/navigation/index.js`, Tab navigator in `src/navigation/TabNavigator.{js,tsx}`).
- Business logic: small service modules under `src/services/` (e.g., `src/services/sync/autoSync`) and utilities in `src/utils/` (e.g., `seedDatabase` used in `App.tsx`).
- Hooks: centralized exports in `src/hooks/index.ts` (add any new hook file and export it here).

Key files to read before changing behavior
- `App.tsx` — app bootstrap, calls `seedDatabase()` and `enableAutoSync()`; useful for lifecycle changes.
- `package.json` — scripts: `npm run android`, `npm run ios`, `npm start`, `npm test`, `npm run lint`.
- `src/database/*` — DB schemas and models; migrate carefully.
- `src/navigation/index.js` — stack and dynamic require of `TabNavigator` (handles both `.js` and `.tsx`).
- `src/hooks/index.ts` — canonical export point for custom hooks.

Conventions & patterns
- Mixed TS/JS: repo contains `.ts`, `.tsx`, and `.js` files. Keep file extension consistent when adding new screens/components.
- Hook exports: add your hook file under `src/hooks/` and export it from `src/hooks/index.ts` so other modules import from `src/hooks`.
- Navigation screens: add screen components to `src/screens/` and register them in `src/navigation` stack or tab navigator as appropriate.
- Seed/demo data: `seedDatabase()` is called at startup — update it when you add new models or change sample data.
- Sync: automatic background sync is triggered from `App.tsx` with `enableAutoSync(5)` (interval in minutes). Check `src/services/sync/*` for sync logic and Supabase integration.

> Examples
- Add a new hook:
 1. Create `src/hooks/useFoo.ts`
 2. Add `export * from './useFoo';` to `src/hooks/index.ts`

- Add a new screen:
 1. Create `src/screens/MyScreen.tsx`
 2. Import & register in `src/navigation/index.js` or `TabNavigator`

Developer workflows
- Start Metro: `npm start`
- Run on Android: `npm run android` or `npx react-native run-android`
- Run on iOS: `npm run ios` (use `pod install` in `ios/` when native deps change)
- Clean Android build: `cd android && ./gradlew clean`
- Reset metro cache: `npm start -- --reset-cache`
- Tests: `npm test` (Jest configured)
- Lint: `npm run lint`

Environment notes
- `package.json` declares `node >=20` in `engines` — use Node 20+.
- Native modules and assets: modifying native deps may require `cd ios && pod install` and Android Gradle sync.

Integration points & external deps
- Supabase: `@supabase/supabase-js` — check `SUPABASE-SETUP.md` and `src/services` for usage.
- WatermelonDB: schema changes are sensitive; update `src/database/schemas` and `src/database/models` together.
- Native features: `react-native-fs`, `react-native-image-picker`, and `notifee` are present — follow native install steps when upgrading.

Search tips for agents
- Find hooks: `src/hooks/**`
- Find models/schemas: `src/database/models/**`, `src/database/schemas/**`
- Find screen names wired to navigation: `src/navigation/**/*` and `src/screens/*`

What not to assume
- Do not assume the project is purely TypeScript — mixed extensions exist.
- Do not change DB schemas without updating seed data and model files.

Where to look for more documentation
- Root `README.md` — contains detailed setup and troubleshooting notes (Android device setup, PowerShell scripts for Windows).
- `DOCS/` folder for developer guides.

If unsure, ask the maintainer for clarification and link the change request to a test or a manual verification step (example: run `npx react-native run-android` and verify main screens open).
