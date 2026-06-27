## Why

The repository is empty and lacks established backend standards, data access rules, or boilerplate configurations. Initializing a robust backend application using ExpressJS and Drizzle ORM alongside a Backend Developer Handbook ensures the backend is type-safe, modular, testable, and follows consistent design patterns.

## What Changes

- Initialize the backend application directory at `apps/api/`.
- Configure `tsconfig.json` with path aliases mapping `@/*` to `src/*`.
- Install backend dependencies (Express, CORS, Drizzle ORM, pg driver, Socket.io, Yup/Zod).
- Install devDependencies (TypeScript, ts-node-dev, tsx, tsc-alias, Vitest, Supertest).
- Create the Backend Developer Handbook specification files under the change directory.

## Capabilities

### New Capabilities
- `developer-handbook-backend`: Establishes the backend folder structure, TS configurations, Drizzle schemas, Folder-as-Module routing and repository conventions, and Vitest + Supertest integration tests.

### Modified Capabilities
<!-- None -->

## Impact

- Scaffolds a new Express application under `apps/api/`.
- Configures dev compile scripts and Drizzle kit migrations.
- Sets up database schema generation and migration endpoints.
