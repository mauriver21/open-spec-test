## 1. Root Monorepo Initialization

- [ ] 1.1 Create root package.json with workspace scripts
- [ ] 1.2 Create pnpm-workspace.yaml defining apps/*
- [ ] 1.3 Create root .prettierrc with specified formatting settings

## 2. Express App Scaffolding & Dependencies

- [ ] 2.1 Scaffold backend app under apps/api with TypeScript config
- [ ] 2.2 Configure tsconfig.json with path aliases mapping @/* to src/*
- [ ] 2.3 Install Express, CORS, Drizzle ORM, and pg driver dependencies
- [ ] 2.4 Install devDependencies (tsx, ts-node-dev, tsc-alias, Vitest, Supertest)

## 3. Database & Drizzle Config

- [ ] 3.1 Configure Drizzle client in apps/api/src/db/index.ts
- [ ] 3.2 Define schema entity in apps/api/src/db/schema/users.ts
- [ ] 3.3 Create drizzle.config.ts and database migration runner scripts

## 4. Routing & Boilerplates Implementation

- [ ] 4.1 Create UserRepository folder-module with Drizzle query methods and unit test
- [ ] 4.2 Create UserController folder-module with Express router and Supertest integration test
- [ ] 4.3 Configure Express bootstrap setup in apps/api/src/index.ts and app routes

## 5. Specification Finalization

- [ ] 5.1 Create main specification folder openspec/specs/developer-handbook-backend/
- [ ] 5.2 Move handbook specification files into the main specs folder
