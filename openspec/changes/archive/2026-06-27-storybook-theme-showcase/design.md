## Context

Currently, Storybook loads a static, hardcoded Redux state containing theme `'default'` and mode `'light'`. To allow interactive theme selection and mode toggling directly in the Storybook UI, we need to map Storybook's toolbar controls (globalTypes) to the Redux store environment inside `.storybook/preview.tsx`. We also need to build a new showcase story for `ThemeProvider` to preview key Material UI components.

## Goals / Non-Goals

**Goals:**
- Add toolbar dropdown controls for `theme` ('default', 'ocean', 'sunset') and `mode` ('light', 'dark') in Storybook.
- Write a dynamic decorator in `.storybook/preview.tsx` that re-creates the Redux store on every render with `appState` populated from Storybook's globals.
- Create `src/components/ThemeProvider/index.stories.tsx` showing a showcase of key MUI components (Buttons, Cards, Inputs, Typography, Alerts).
- Document the `interfaces/` directory layout standard for type files.

**Non-Goals:**
- Introducing extra package dependencies.

## Decisions

### 1. Storybook Toolbar Configuration
We will define `globalTypes` in `.storybook/preview.tsx`:
- `theme`: selection of `'default'`, `'ocean'`, `'sunset'` with a paintbrush icon.
- `mode`: selection of `'light'`, `'dark'` with a circlehollow icon.

### 2. Dynamic Redux Decorator
Instead of a static `mockStore`, we will define a decorator function in `decorators` that reads `context.globals.theme` and `context.globals.mode` and instantiates a mock Redux store dynamically. This passes the active theme/mode values straight into our custom `ThemeProvider` component via standard Redux selectors.

### 3. Theme Provider Story
We will write a `ThemeProvider` story that renders common MUI elements so developers can visually verify their styling in all theme/mode combinations.

### 4. Interfaces Folder Layout Conventions
We will update the specifications to define the folder layout and conventions for types and interfaces:
- Create a `src/interfaces/` folder for shared/global types (e.g., `User`, `Item`).
- Enforce the single-file type principle: each interface must reside in its own separate file (e.g., `src/interfaces/User.ts` instead of grouping unrelated model types).
- Component-specific types and props (e.g., `ButtonProps`, `CardProps`) must remain encapsulated directly inside the component's implementation file.

## Risks / Trade-offs

- **Risk**: Store recreation performance.
- **Mitigation**: Creating a simple, lightweight Redux store on every render has negligible CPU overhead in Storybook and ensures the theme switcher reacts instantly.
