## Why

To verify how the application's multi-theme configurations ('default', 'ocean', 'sunset') render across all common Material UI components, we need a centralized Storybook story for the `ThemeProvider`. Additionally, configuring Storybook's toolbar to allow dynamic selection of themes and modes directly from the toolbar UI will greatly improve the design feedback loop and component isolation testing.

## What Changes

- Create a new Storybook story for the custom `ThemeProvider` component (`src/components/ThemeProvider/index.stories.tsx`) that renders a showcase of various standard Material UI components (such as Buttons, Typography, Form Controls, Cards, Dialogs, etc.).
- Update Storybook's configuration (`.storybook/preview.tsx`) to define custom toolbar controls (for choosing the active theme type and mode) and configure a global decorator that wraps all stories in a custom themed layout based on the toolbar selection.
- Update the `developer-handbook-frontend` testing spec to document these Storybook theme integration conventions.
- Update the directory layout specification in `structure.md` to include the `interfaces/` folder for general types, requiring each type to be in its own single file, while component-specific props remain inside component files.

## Capabilities

### New Capabilities
<!-- None -->

### Modified Capabilities
- `developer-handbook-frontend`: Updating the testing/Storybook specifications to include dynamic toolbar theme selectors, and the structure specifications to define the `interfaces/` folder conventions.

## Impact

- `apps/web/.storybook/preview.tsx`: Add toolbar controls and a custom decorator that instantiates the active theme and wraps stories in the theme context.
- `apps/web/src/components/ThemeProvider/index.stories.tsx`: New file containing the story for showcasing all key Material UI components under the selected theme.
- `openspec/specs/developer-handbook-frontend/testing.md`: Document the Storybook toolbar theme-provider integration.
- `openspec/specs/developer-handbook-frontend/structure.md`: Document the `interfaces/` folder layout.
