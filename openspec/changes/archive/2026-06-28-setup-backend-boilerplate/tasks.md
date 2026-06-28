## 1. Root Monorepo Initialization

- [x] 1.1 Create root package.json with workspace scripts
- [x] 1.2 Create pnpm-workspace.yaml defining apps/*
- [x] 1.3 Create root .prettierrc with specified formatting settings

## 2. Express App Scaffolding & Dependencies

- [x] 2.1 Scaffold backend app under apps/api with TypeScript config
- [x] 2.2 Configure tsconfig.json with path aliases mapping @/* to src/*
- [x] 2.3 Install Express, CORS, Drizzle ORM, and pg driver dependencies
- [x] 2.4 Install devDependencies (tsx, ts-node-dev, tsc-alias, Vitest, Supertest)

## 3. Database & Drizzle Config

- [x] 3.1 Configure Drizzle client in apps/api/src/db/index.ts
- [x] 3.2 Define schema entity in apps/api/src/db/schema/users.ts
- [x] 3.3 Create drizzle.config.ts and database migration runner scripts

## 4. Routing & Boilerplates Implementation

- [x] 4.1 Create UserRepository folder-module with Drizzle query methods and unit test
- [x] 4.2 Create UserController folder-module with Express router and Supertest integration test
- [x] 4.3 Configure Express bootstrap setup in apps/api/src/index.ts and app routes

## 5. Specification Finalization

- [x] 5.1 Create main specification folder openspec/specs/developer-handbook-backend/
- [x] 5.2 Move handbook specification files into the main specs folder
