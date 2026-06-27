## Context

The codebase is currently empty and requires bootstrapping. To support multi-application development, we will establish a `pnpm` monorepo containing a React SPA frontend application (`apps/web`) styled with Material UI (MUI). All configurations (Vite, Vitest, Storybook, Prettier) and conventions (folder-as-module) must be set up and documented.

## Goals / Non-Goals

**Goals:**
- Initialize the root monorepo layout using `pnpm` workspaces.
- Initialize the frontend application under `apps/web` using Vite + React + TypeScript + Material UI.
- Establish strict code style definitions via `.prettierrc` (2-space indents, single quotes, semicolons).
- Set up Vitest testing and Storybook configurations for isolated development.
- Implement path alias imports mapping `@/*` to `src/*`.

**Non-Goals:**
- Setting up the backend application (`apps/api`), database integrations, or backend handbook specs.
- Writing actual business views, complex routing structures, or backend communication clients.

## Decisions

### 1. pnpm Workspaces
- **Choice**: Use `pnpm` to manage the monorepo workspace.
- **Rationale**: Highly efficient package caching, fast dependency resolution, and native workspace integration without setup complexity.

### 2. Vitest for Testing
- **Choice**: Use `Vitest` instead of `Jest`.
- **Rationale**: Vitest integrates natively with Vite's build server, shares `vite.config.ts` configuration, and compiles TypeScript files out of the box without requiring `ts-jest` or secondary transpilations.

### 3. Folder-as-Module Convention
- **Choice**: Wrap every module (components, hooks, utilities, context providers) inside a folder with an `index.ts`/`index.tsx` entry point.
- **Rationale**: Facilitates easy co-location of component source code, CSS, Storybook stories, and Vitest test suites, keeping files highly discoverable and self-contained.

### 4. Absolute Path Aliasing
- **Choice**: Configure `@/*` path mapping to `src/*` inside `tsconfig.app.json` and map it in Vite using `vite-tsconfig-paths`.
- **Rationale**: Prevents messy relative path structures (e.g., `../../../../components/Button`) and makes file movements safer.

## Risks / Trade-offs

- **[Risk] Path Alias resolution in Storybook**  
  → *Mitigation*: Configure Storybook's framework to use Vite (`@storybook/react-vite`). This ensures Vite resolves `@/*` paths using the shared `vite-tsconfig-paths` plugin during story loading.
- **[Risk] Prettier config conflicts with IDEs**  
  → *Mitigation*: Check in a root `.prettierrc` so code editors automatically load settings (2 spaces, single quotes, semicolons) without requiring manual developer configurations.
