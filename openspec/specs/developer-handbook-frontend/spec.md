# Frontend Developer Handbook Spec

This capability defines the directory layouts, coding style, formatting standards, and testing/story practices for the React SPA application.

For detailed guidelines and boilerplates, see:
- [Directory Structure & Dependencies](./structure.md)
- [Configuration Files](./configurations.md)
- [Component & Folder Conventions](./conventions.md)
- [Testing & Storybook Setup](./testing.md)
- [Redux State & Model Boilerplate (react-redux-use-model)](./state-management.md)
- [Internationalization (i18n) Architecture & Boilerplate](./i18n.md)
- [Routing Architecture (React Router Dom)](./routing.md)
- [API Mocking (MSW) Architecture & Boilerplate](./mocks.md)
- [Theme & Styling Conventions](./styling.md)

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

### Requirement: Multi-Language Translation & Dynamic Hydration
The application SHALL support reactive internationalization using namespaced translation JSON catalogs, dynamically hydrated based on the Redux language state.

#### Scenario: Verify reactive language rendering
- **WHEN** the application language selection changes in the Redux store
- **THEN** all wrap-components and text nodes reading translations must instantly update to render in the selected language

### Requirement: Declarative Object-Based Routing
The application SHALL define all routing paths and nested templates using an array of `RouteObject` records, setting `/` to render the `LoginPage` component and `/dashboard` to render the `DashboardPage` component, and wrap the hydration tree inside the `BrowserRouter` context.

#### Scenario: Verify route matching
- **WHEN** resolving application paths
- **THEN** the React App component must dynamically render active routes using `useRoutes` within a `BrowserRouter` context provider, showing the Login view at `/` and the Dashboard view at `/dashboard`

### Requirement: API Request Intercepting & Local Mocking
The application SHALL support in-browser network interception and stateful mocking using Mock Service Worker (MSW) in development environments.

#### Scenario: Verify MSW interception
- **WHEN** running the application in a development environment and an API request is made
- **THEN** it must be intercepted and handled by registered MSW handlers using in-memory datasets

### Requirement: Theme-Driven Styling & Color Palette Constraint
Component styles SHALL exclusively use the design tokens and colors defined in the active Material UI theme palette. Hardcoding raw hex color codes, RGB/RGBA strings, or HSL literals inside React components is forbidden.

#### Scenario: Verify lack of raw hex colors
- **WHEN** components are styled or linted
- **THEN** they must access color properties through the MUI theme object (e.g., `theme.palette.primary.main`)

### Requirement: Multi-Theme & Reactive Mode Support
The application SHALL support multiple independent themes (e.g., default, ocean), each containing fully compiled light and dark modes, reactive to the global Redux theme state.

#### Scenario: Toggle light/dark mode and switch themes
- **WHEN** user changes the active theme name or mode in Redux
- **THEN** the `ThemeProvider` must instantly apply the corresponding compiled theme configuration

### Requirement: Mandatory UI Localization
All user-facing text strings SHALL be defined in translation catalogs and accessed reactively via the translation engine. Raw or hardcoded string literals in presentation layer components are forbidden.

#### Scenario: Verify use of t function
- **WHEN** UI components rendering text are parsed or reviewed
- **THEN** they must resolve all text dynamically using the `t` function from `useTranslation` rather than raw string literals.

### Requirement: Active Theme & Mode Selection
The application SHALL support selecting the active theme (default, ocean, sunset) and mode (light, dark) from the Home Page. The selection SHALL instantly update the theme context and persist in the global Redux state.

#### Scenario: Change active theme and toggle mode
- **WHEN** the user selects a new theme option or toggles the light/dark mode switch
- **THEN** the state must be updated in Redux, and the ThemeProvider must apply the selected styling instantly.

### Requirement: Storybook Theme Integration
Storybook SHALL support choosing active themes and modes dynamically from the Storybook toolbar and reflect these changes on all rendered component stories.

#### Scenario: Change theme in Storybook toolbar
- **WHEN** the developer selects a theme or mode in the Storybook toolbar
- **THEN** all stories wrapped in the theme context must update their styles instantly.

### Requirement: General Type Separation (Interfaces)
All general data model types and interfaces SHALL reside inside the `src/interfaces/` directory as single-type/single-interface files. Component-specific props and types SHALL remain encapsulated in their respective component files.

#### Scenario: Verify interface location
- **WHEN** general types or component-specific types are inspected
- **THEN** general types must reside in `src/interfaces/` (one file per type), while component-specific types must reside in the component files.

### Requirement: Windows 11 Theme Selection
The application SHALL support selecting the Windows 11 theme configuration (light and dark mode palette tokens) from the Theme Selector component.

#### Scenario: Change active theme to win11
- **WHEN** the user selects the Windows 11 theme option
- **THEN** the active layout must render using the Windows 11 blue accent colors and mica-style backgrounds.

### Requirement: Windows 11 Fluent Component Styling
The Windows 11 theme SHALL support advanced layout styling including customized component border-radii, non-all-caps buttons, and thin transparent boundaries to reflect the Windows 11 Fluent mockup layout.

#### Scenario: Verify Windows 11 Fluent styling details
- **WHEN** the Windows 11 theme is active
- **THEN** buttons must render without forced uppercase, card shapes must use an 8px border-radius, and alerts must display thin translucent backgrounds.

### Requirement: macOS Tahoe Theme Selection
The application SHALL support selecting the macOS Tahoe theme configuration (light and dark mode palette tokens) from the Theme Selector component.

#### Scenario: Change active theme to tahoe
- **WHEN** the user selects the macOS Tahoe theme option
- **THEN** the active layout must render using the macOS Tahoe blue accent colors and translucent glassmorphism backgrounds.

### Requirement: macOS Tahoe Fluent Component Styling
The macOS Tahoe theme SHALL support advanced layout styling including 12px rounded borders, smooth transitions, and translucent background fills reflecting the macOS Tahoe UI design mockup.

#### Scenario: Verify macOS Tahoe styling details
- **WHEN** the macOS Tahoe theme is active
- **THEN** cards and dialogs must render with a 12px border-radius, buttons must use smooth active transitions, and panels must display translucent glass-like fills.
