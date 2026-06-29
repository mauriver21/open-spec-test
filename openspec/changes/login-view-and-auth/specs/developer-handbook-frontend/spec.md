## MODIFIED Requirements

### Requirement: Declarative Object-Based Routing
The application SHALL define all routing paths and nested templates using an array of `RouteObject` records, setting `/` to render the `LoginPage` component and `/dashboard` to render the `DashboardPage` component, and wrap the hydration tree inside the `BrowserRouter` context.

#### Scenario: Verify route matching
- **WHEN** resolving application paths
- **THEN** the React App component must dynamically render active routes using `useRoutes` within a `BrowserRouter` context provider, showing the Login view at `/` and the Dashboard view at `/dashboard`
