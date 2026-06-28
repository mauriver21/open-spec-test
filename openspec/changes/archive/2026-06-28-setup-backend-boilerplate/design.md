## Context

The backend service is currently non-existent and needs to be bootstrapped. We will establish an ExpressJS backend application (`apps/api`) configured with Drizzle ORM (PostgreSQL) and Vitest + Supertest integration testing. It will enforce the folder-as-module structure and standard Prettier styles.

## Goals / Non-Goals

**Goals:**
- Initialize the backend application folder under `apps/api/` with TS and Drizzle setup.
- Define a root `.prettierrc` (with 2-space indents, single quotes, and semicolons).
- Setup Drizzle ORM PostgreSQL drivers, migrations CLI, and database connection clients.
- Configure Vitest + Supertest integration test boilerplates.
- Configure path alias imports mapping `@/*` to `src/*` using `tsconfig.paths` and `tsc-alias`.

**Non-Goals:**
- Initializing the React frontend application (`apps/web`) or stories frameworks.
- Setting up production database instances or Docker files.

## Decisions

### 1. Drizzle ORM
- **Choice**: Use `drizzle-orm` with PostgreSQL (`pg` driver).
- **Rationale**: Clean, lightweight, type-safe ORM that maps directly to SQL schemas without runtime overhead or complex XML/DSL mappings.

### 2. tsc-alias for Production Builds
- **Choice**: Use `tsc-alias` as a post-build step (`tsc && tsc-alias`).
- **Rationale**: The TypeScript compiler (`tsc`) does not resolve path aliases (e.g. `@/db` to `./dist/src/db`) in output JS files. `tsc-alias` replaces aliases in build outputs cleanly.

### 3. Folder-as-Module
- **Choice**: Wrap all controllers, repositories, services, and middlewares inside folders with `index.ts` files.
- **Rationale**: Standardizes structures and keeps tests co-located next to implementation files.

### 4. Vitest and Supertest
- **Choice**: Use `Vitest` with `supertest` for integration testing.
- **Rationale**: Blazing fast testing execution, native ES modules support, and easy in-memory HTTP routing assertions.

## Risks / Trade-offs

- **[Risk] Path Alias resolution failure in runtime**  
  → *Mitigation*: Register paths in dev mode using `-r tsconfig-paths/register` in `ts-node-dev` scripts.
- **[Risk] Schema synchronization out-of-sync**  
  → *Mitigation*: Enforce database migrations generated via `drizzle-kit generate` and run through `migrate.ts` execution scripts.
