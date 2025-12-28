# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run start          # Start Expo dev server
npm run ios            # Start on iOS simulator
npm run android        # Start on Android emulator
npm run web            # Start on web browser
npm run typecheck      # Run TypeScript type checking
npx expo start --clear # Clear cache and start
```

## Architecture

This is an Expo SDK 54 template project using **Expo Router v6** for file-based routing.

### Key Stack
- React Native 0.81.5 + React 19
- Expo Router v6 (file-based routing, typed routes enabled)
- TypeScript with strict mode
- New Architecture enabled

### Project Structure

```
src/
├── app/                 # Routes (file = URL path)
│   ├── _layout.tsx      # Root Stack navigator
│   ├── index.tsx        # Entry point → redirects to (tabs)
│   ├── +not-found.tsx   # 404 page
│   └── (tabs)/          # Tab group (parentheses = route group, not in URL)
│       ├── _layout.tsx  # Tab navigator config
│       ├── index.tsx    # "/" - Home tab
│       └── settings.tsx # "/settings" - Settings tab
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
Use `@/*` for absolute imports from `src/`:
```typescript
import { Button } from '@/components/Button';
```
