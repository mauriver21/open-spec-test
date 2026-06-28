# Backend Developer Handbook Spec

This capability defines the directory layouts, database integrations, route handlers, and testing practices for the ExpressJS + Drizzle API application (`apps/api`).

For detailed guidelines and boilerplates, see:
- [Directory Structure & Dependencies](./structure.md)
- [Configuration & Server Bootstrap](./configurations.md)
- [Component & Folder Conventions](./conventions.md)
- [Testing Setup (Vitest + Supertest)](./testing.md)

## ADDED Requirements

### Requirement: Standardized Backend Directory Layout
The backend application SHALL follow a structured layout comprising config loaders, constants, controllers, database schemas, middlewares, domain models, data repositories, routes, validators, and utilities.

#### Scenario: Verify layout existence
- **WHEN** the backend application directory is checked
- **THEN** it must contain folders for config, constants, controllers, db, middlewares, models, repositories, routes, validators, and utils

### Requirement: Folder-as-Module Packaging
Every controller router, repository access layer, middleware, utility function, and request validator SHALL be folder-based with an `index.ts` entry file.

#### Scenario: Verify module import resolution
- **WHEN** importing a repository or handler
- **THEN** it must resolve through its directory index file (e.g., `repositories/userRepository/index.ts`)

### Requirement: Drizzle ORM Schema Integration
The backend SHALL use Drizzle ORM for type-safe database access and define PostgreSQL table entities under `src/db/schema/`.

#### Scenario: Verify DB client configuration
- **WHEN** database client is initialized in code
- **THEN** it must connect via the unified db client using Drizzle schemas

### Requirement: Absolute Path Resolution
The backend build pipeline and TypeScript compiler SHALL resolve absolute path imports starting with `@/*` mapping directly to `src/*`.

#### Scenario: Check path alias compilation
- **WHEN** compiling TypeScript source files
- **THEN** all `@/` prefix imports must resolve to their correct paths, and `tsc-alias` must rewrite them in build output

### Requirement: Six-Layer Request Execution Flow
The backend application SHALL route and process client HTTP requests using 6 distinct execution layers:
1. Routing (specifying paths, verbs, and handler mapping)
2. Payload Validation (verifying request body shape using validators)
3. Controller Handler (managing HTTP status codes, payload extractions, and error formats)
4. Repository (mediating database models and business logic)
5. Model Layer (wrapping Drizzle ORM queries)
6. Schema Definitions (declaring SQL table schemas via pgTable)

#### Scenario: Verify route request flow execution
- **WHEN** client triggers an HTTP request
- **THEN** it must traverse validation, controller, repository, model, and ORM schemas in sequential order

### Requirement: Functional Programming Paradigm
The backend codebase SHALL adhere to functional programming principles, avoiding the use of classes, inheritance, or instance state. Modules (controllers, repositories, models, utilities) MUST be declared as functions or factory functions returning closures. Factory functions that return instantiated module objects MUST be prefixed with the word `create` (e.g., `createUserRepository`, `createUserModel`, `createUserController`).

#### Scenario: Verify lack of classes
- **WHEN** checking backend source files
- **THEN** they must not contain class declarations (`class` keyword) unless required by external library configurations

#### Scenario: Verify factory naming prefix
- **WHEN** declaring a factory function that returns an instantiated module
- **THEN** its name must be prefixed with `create`
