## Why

Currently, our application boots directly into the `HomePage` view, which lacks any authentication gating or user persistence features. To introduce secure user access, persist sessions across browser reloads, and route users appropriately, we must implement a generic glassmorphic Login view based on the provided mockup, add Redux Persist integration, and redirect authenticated users to a new empty Dashboard view.

## What Changes

- Create a new `Login` page view (`apps/web/src/pages/LoginPage/`) matching the provided glassmorphic mockup layout.
- Create a new empty `Dashboard` page view (`apps/web/src/pages/DashboardPage/`).
- Remove `HomePage` and replace the root route `/` to render the `Login` view.
- Add `/dashboard` route rendering the `Dashboard` view.
- Integrate Redux Persist to persist the authentication state (authenticated user details) inside `localStorage`.
- Create stateful mock authentication API handlers using Mock Service Worker (MSW) to intercept and authenticate login request payloads.
- Save the provided mockup image inside the assets directory of the change.

## Capabilities

### New Capabilities
- `user-authentication`: Outlines login screen aesthetics, validation schemas, mock API endpoints, Redux Persist persistence layer, and dashboard redirect flows.

### Modified Capabilities
- `developer-handbook-frontend`: Modify main application routing specifications to replace the default home page with the login entrypoint and add dashboard views.

## Impact

- `apps/web/src/pages/LoginPage/`: New login page component.
- `apps/web/src/pages/DashboardPage/`: New empty dashboard view.
- `apps/web/src/routes/index.tsx`: Replace `/` route with `LoginPage` and add `/dashboard` route.
- `apps/web/src/states/`: Add user authentication state model using `react-redux-use-model` or standard RTK and configure Redux Persist.
- `apps/web/src/api-clients/`: Add auth client endpoints.
- `apps/web/src/mocks/`: Register login handlers.
