## ADDED Requirements

### Requirement: Glassmorphic Login Layout
The application SHALL render a high-fidelity glassmorphic login interface matching the Ebolt design mockup, featuring a translucent input card, email/password entry fields, a "Get Started" submission button, and social login icons.

#### Scenario: Verify login layout rendering
- **WHEN** the login view is mounted
- **THEN** it must display email and password input fields, a forgot password link, a sign-in action button, and social providers (Google, Facebook, Apple).

### Requirement: Stateful Mock Authentication API Interception
The application development environment SHALL intercept login requests using Mock Service Worker (MSW) to validate credentials and return stateful mock user profiles.

#### Scenario: Successful login submission
- **WHEN** the user submits valid credentials (e.g. any email and password)
- **THEN** the mock API client must intercept the request, return a successful status with a mock session token, and store the authenticated user profile in the Redux state.

### Requirement: Session Persistence with Redux Persist
The application SHALL persist the authenticated user session within browser `localStorage` using Redux Persist, so that refreshing the page retains the active logged-in session.

#### Scenario: Reloading active authenticated page
- **WHEN** the user reloads the browser while authenticated
- **THEN** the persisted Redux state must be hydrated from `localStorage` and the session must remain active without prompting for credentials.

### Requirement: Dashboard Redirection Flow
The application SHALL route authenticated users to a secure, empty `/dashboard` page and redirect unauthenticated attempts back to the `/` root login path.

#### Scenario: Authenticated routing redirection
- **WHEN** the user logs in successfully or visits `/dashboard` while authenticated
- **THEN** the router must mount the empty Dashboard component view.
