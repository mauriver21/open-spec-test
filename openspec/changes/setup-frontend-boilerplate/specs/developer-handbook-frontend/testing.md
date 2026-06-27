# Testing & Storybook Setup

## Testing Strategy
- **Logical Helpers/Hooks/Utilities**: Must have corresponding unit tests (`index.test.ts`).
- **UI Components**: Must have Storybook stories (`index.stories.tsx`). If the component has no state/logic and can be tested visually using Storybook, the `index.test.tsx` file is **optional**. Only add `index.test.tsx` if the component contains logical operations, handlers, or custom interactions requiring assertion validation.

## 1. Vitest & RTL Packages

### Required Packages (pnpm)

```bash
pnpm add -D vitest @testing-library/react @testing-library/jest-dom jsdom @testing-library/user-event
```

### Test Setup Assertion Extension (`src/setupTests.ts`)

Create this file to make all Jest-DOM assertions (like `.toBeInTheDocument()`) globally available in Vitest:

```typescript
import '@testing-library/jest-dom';
```

---

## 2. Integrating MSW with Vitest

For tests that trigger API calls (e.g. Hooks, Repositories, or Components), configure MSW's Node server wrapper to intercept calls during test runs.

### 1. Setup Test Setup File (`src/setupTests.ts`)
Configure Vitest to start the mock server before tests run, reset request handlers between tests (critical for test isolation), and shutdown after all tests finish:

```typescript
import { beforeAll, afterEach, afterAll } from 'vitest';
import { server } from '@/mocks/server';
import '@testing-library/jest-dom';

// Start server before all tests
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));

// Reset handlers after each test (prevents test cross-contamination)
afterEach(() => server.resetHandlers());

// Clean up after all tests are done
afterAll(() => server.close());
```

---

## 3. Minimal Storybook Setup

Storybook renders React components in isolation. All story files (`*.stories.tsx`) SHALL be colocated directly next to the UI component or function they target (e.g., `src/components/Button/index.stories.tsx`).

### Configuration Files

Storybook config files reside in `.storybook/` at the root of the React app workspace.

#### `.storybook/main.ts`

```typescript
import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: [
    '@storybook/addon-links',
    '@storybook/addon-essentials',
    '@storybook/addon-interactions',
  ],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  docs: {
    autodocs: 'tag',
  },
};

export default config;
```

#### `.storybook/preview.ts`

```typescript
import type { Preview } from '@storybook/react';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
```

[Go back to Table of Contents](./spec.md)
