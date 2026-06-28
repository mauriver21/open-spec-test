## Why

The application currently supports 'default' and 'ocean' themes with light and dark modes, but lacks a user interface to toggle between these options reactively. Adding a new, vibrant 'sunset' theme and a dedicated Theme Switcher UI component on the Home Page will demonstrate the reactivity of our Material UI theme integration and provide a richer user experience.

## What Changes

- Create a new theme `sunset` with light and dark mode palette tokens under `src/assets/themes/sunset/`.
- Update the global theme aggregator (`src/assets/themes/index.ts`) to register the `sunset` theme and update the `ThemeType` definition.
- Build a Theme Switcher UI component (dropdown for theme type selection, icon buttons for light/dark mode toggle) and integrate it into the `HomePage`.
- Add local translation catalog entries in English and Spanish for the theme selector UI controls.
- Update the `developer-handbook-frontend` styling spec to document the new `sunset` theme and the theme switcher component conventions.

## Capabilities

### New Capabilities
<!-- None -->

### Modified Capabilities
- `developer-handbook-frontend`: Update the styling and theme specifications to document the new `sunset` theme and include the theme-switching component conventions.

## Impact

- `apps/web/src/assets/themes/sunset/`: New directory containing light/dark mode tokens and index builder.
- `apps/web/src/assets/themes/index.ts`: Extend `ThemeType` union type to include `'sunset'` and register the new theme.
- `apps/web/src/pages/HomePage/index.tsx`: Add a visual card containing controls to select the active theme and toggle light/dark mode.
- `openspec/specs/developer-handbook-frontend/styling.md`: Document the `sunset` theme option.
