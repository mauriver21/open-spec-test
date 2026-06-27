## Why

The repository is currently empty and lacks established coding standards, file naming rules, or structural boilerplate. Initializing a robust pnpm monorepo structure with a refined frontend application and a Frontend Developer Handbook ensures future development is consistent, testable, and aligned with standard guidelines.

## What Changes

- Initialize the root workspace containing `pnpm-workspace.yaml`, `.prettierrc`, and `package.json`.
- Initialize `apps/web/` as a Vite + React + TypeScript + Material UI application.
- Set up root configurations for Prettier (2-space indents, single quotes, semicolons required).
- Create the Frontend Developer Handbook specification as a set of split-file documents outlining project standards.

## Capabilities

### New Capabilities
- `developer-handbook-frontend`: Establishes the folder-as-module convention, coding rules, component/hook boilerplates, Vitest test suites, and Storybook settings for the React application.

### Modified Capabilities
<!-- None -->

## Impact

- Scaffolds a new monorepo layout.
- Installs foundational devDependencies (Vite, Vitest, Storybook, Prettier).
- Sets up standard runtime libraries (React, Material UI, Redux Toolkit, Axios).
