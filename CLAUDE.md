# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run start          # Start Expo dev server
npm run ios            # Start on iOS simulator
npm run android        # Start on Android emulator
npm run web            # Start on web browser
npm run typecheck      # Run TypeScript type checking
npm run lint           # Run ESLint (expo lint)
npm run format         # Format all files with Prettier
npm run format:check   # Check formatting without writing
npm test               # Run jest test suite
npm run test:watch     # Run jest in watch mode
npx expo start --clear # Clear cache and start
```

## Architecture

This is an Expo SDK 57 template project using **Expo Router** for file-based routing.

### Key Stack

- React Native 0.86 + React 19.2
- Expo Router 57.x (file-based routing, typed routes enabled; no react-navigation dependency since SDK 56)
- i18next v26 + react-i18next v17 (internationalization)
- TypeScript 6.0 with strict mode
- New Architecture (the only supported option since SDK 55)
- ESLint 9 flat config (`eslint-config-expo`) + Prettier
- jest-expo + @testing-library/react-native v14

### Project Structure

```
src/
├── app/                 # Routes (file = URL path) — route files only, no tests here
│   ├── _layout.tsx      # Root Stack navigator (initializes i18n)
│   ├── index.tsx        # Entry point → redirects to (tabs)
│   ├── +not-found.tsx   # 404 page
│   └── (tabs)/          # Tab group (parentheses = route group, not in URL)
│       ├── _layout.tsx  # Tab navigator config
│       ├── index.tsx    # "/" - Home tab
│       └── settings.tsx # "/settings" - Settings tab
├── __tests__/           # Tests (kept out of src/app so they are not treated as routes)
├── i18n/                # Internationalization
│   ├── index.ts         # i18n configuration (createInstance)
│   ├── i18next.d.ts     # TypeScript declarations (en.json is the schema)
│   └── locales/         # Translation files (en.json, ko.json)
├── components/          # Reusable UI components
├── hooks/               # Custom React hooks
├── utils/               # Utility functions
└── constants/           # Constants and config values
```

### Routing Conventions

- `_layout.tsx`: Defines navigator for sibling routes
- `(folder)`: Route group - groups routes without affecting URL
- `[param].tsx`: Dynamic route segment
- `+not-found.tsx`: Catch-all 404 page

### Import Aliases

Use `@/*` for absolute imports from `src/` (configured in `tsconfig.json` paths and jest `moduleNameMapper`):

```typescript
import { Button } from '@/components/Button';
```

### Internationalization (i18n)

Use `useTranslation` hook for translations:

```typescript
import { useTranslation } from 'react-i18next';

const { t } = useTranslation();
<Text>{t('home.title')}</Text>
```

- Add translations to `src/i18n/locales/{lang}.json` — add new keys to **en.json first** (it is the TypeScript schema via `i18next.d.ts`), then mirror in ko.json
- Device language is auto-detected via `expo-localization`

### Testing

- Test files live in `src/__tests__/` (never inside `src/app/` — Expo Router would treat them as routes)
- `@testing-library/react-native` v14: `render` is **async** — always `await render(<Component />)`
- Import `@/i18n` in tests that render components using `useTranslation`

### Config Notes (SDK 55+)

- `newArchEnabled` and `android.edgeToEdgeEnabled` no longer exist in app.json (both are mandatory now)
- Splash screen is configured via the `expo-splash-screen` config plugin, not a top-level `splash` key
- `tsconfig.json` must not use `baseUrl` (removed in TypeScript 7; `paths` resolve relative to the tsconfig)
- Never add registry or proxy configuration to this repo (no `registry=` lines in `.npmrc`) — registry selection is a per-machine concern, not a project concern

## CI

GitHub Actions (`.github/workflows/ci.yml`) runs on push to main and PRs: typecheck → lint (zero warnings) → format check → tests. Keep all four green.
