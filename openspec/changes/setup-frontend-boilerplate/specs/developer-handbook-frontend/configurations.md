# Configuration Files

## 1. TypeScript Paths Configuration (`tsconfig.app.json`)

To enable clean path imports, use path alias configurations pointing to `@/*`:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable", "dom", "esnext"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "baseUrl": "./",
    "paths": {
      "@/api-clients/*": ["src/api-clients/*"],
      "@/assets/*": ["src/assets/*"],
      "@/components/*": ["src/components/*"],
      "@/constants/*": ["src/constants/*"],
      "@/contexts/*": ["src/contexts/*"],
      "@/hocs/*": ["src/hocs/*"],
      "@/hooks/*": ["src/hooks/*"],
      "@/interfaces/*": ["src/interfaces/*"],
      "@/i18n/*": ["src/i18n/*"],
      "@/layouts/*": ["src/layouts/*"],
      "@/mocks/*": ["src/mocks/*"],
      "@/models/*": ["src/models/*"],
      "@/pages/*": ["src/pages/*"],
      "@/routes": ["src/routes"],
      "@/states": ["src/states"],
      "@/store": ["src/store.ts"],
      "@/utils/*": ["src/utils/*"]
    }
  },
  "include": ["src"]
}
```

## 2. Vite & Vitest Configuration (`vite.config.ts`)

The build pipeline loads environment variables, automatically checks Typescript types, and registers the `tsconfig.json` path mappings with Vite. It also houses the **Vitest** configuration:

```typescript
/// <reference types="vitest" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tsconfigPaths from 'vite-tsconfig-paths';
import EnvironmentPlugin from 'vite-plugin-environment';
import checker from 'vite-plugin-checker';
import * as dotenv from 'dotenv';

// Load environment variables according to NODE_ENV
const envPaths = {
  development: '.env.dev',
  production: '.env.prod',
};

dotenv.config({
  path: envPaths[process.env.NODE_ENV as keyof typeof envPaths] || '.env.dev',
});

export default defineConfig({
  plugins: [
    react(),
    // Perform type checking asynchronously in a separate process
    checker({
      typescript: {
        tsconfigPath: './tsconfig.app.json',
      },
      overlay: false,
    }),
    // Resolve TS path mappings automatically in Vite imports
    tsconfigPaths(),
    EnvironmentPlugin('all'),
  ],
  server: {
    port: 5173,
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/setupTests.ts'],
  },
});
```

[Go back to Table of Contents](./spec.md)
