# Frontend Developer Handbook Spec

This capability defines the directory layouts, coding style, formatting standards, and testing/story practices for the React SPA application.

For detailed guidelines and boilerplates, see:
- [Directory Structure & Dependencies](./structure.md)
- [Configuration Files](./configurations.md)
- [Component & Folder Conventions](./conventions.md)
- [Testing & Storybook Setup](./testing.md)
- [Redux State & Model Boilerplate (react-redux-use-model)](./state-management.md)

## ADDED Requirements

### Requirement: Standardized Directory Layout
The React application SHALL follow a structured layout comprising distinct folders for presentation (components), state (states/models), network calls (api-clients), routes, utilities, layouts, and page views.

#### Scenario: Verify layout existence
- **WHEN** the frontend application directory is checked
- **THEN** it must contain folders for components, states, models, api-clients, routes, utils, layouts, and pages

### Requirement: Folder-as-Module Component Packaging
Every component, hook, HOC, context, repository, and utility module SHALL live inside its own directory. The entry file must be named `index.ts` or `index.tsx`.

#### Scenario: Check module entry file
- **WHEN** importing a component or utility module
- **THEN** it must resolve through a directory index file (e.g., `components/Button/index.tsx`)

### Requirement: Prettier Code Formatting
The repository SHALL enforce code styling via Prettier. The configuration must enforce 2-space indents, single quotes, and trailing semicolons.

#### Scenario: Validate Prettier config
- **WHEN** formatting check runs on a source file
- **THEN** it must fail if double quotes, tab characters, or missing semicolons are present

### Requirement: Co-located Unit Tests and Stories
UI components SHALL co-locate their Storybook stories (`index.stories.tsx`). Logical helpers SHALL co-locate their unit tests (`index.test.ts` or `index.test.tsx`) within the module's directory. Unit test files (`index.test.tsx`) are optional for presentation-only components that are sufficiently verified using Storybook.

#### Scenario: Check co-located test and story files
- **WHEN** inspecting a component directory
- **THEN** the story file `index.stories.tsx` must be present, but the unit test file `index.test.tsx` is only required if the component contains business logic that cannot be fully verified via Storybook stories

### Requirement: Absolute Path Resolution
The frontend application build tooling and TypeScript configuration SHALL resolve absolute path imports starting with `@/*` mapping directly to `src/*`.

#### Scenario: Verify absolute imports
- **WHEN** parsing code imports starting with `@/`
- **THEN** the compiler must map them directly to files under `src/`

### Requirement: Centralized State Management & Normalized Entities
The application SHALL manage global state using Redux Toolkit combined with `react-redux-use-model` for entity normalization and query states.

#### Scenario: Verify store integration
- **WHEN** configuring the Redux store
- **THEN** it must include the `normalizedEntitiesState` reducer and ignore internal model actions during serializable checking.
