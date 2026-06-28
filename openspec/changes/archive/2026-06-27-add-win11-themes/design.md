## Context

We are adding a new theme option `win11` with light and dark mode configurations to support clean desktop-like design tokens. We will register this new theme across Redux state slices, the custom `ThemeProvider`, and local translation catalogs.

## Goals / Non-Goals

**Goals:**
- Design a high-fidelity light and dark mode palette for Windows 11 themes.
- Update Redux and React component types to include the `'win11'` theme type.
- Register the theme to compile under the global themes aggregate list.

**Non-Goals:**
- Modifying UI layouts or page structures.

## Decisions

### 1. Windows 11 Theme Color Palettes
We will define:
- **Light mode**:
  - Primary: `#0067c0` (Classic Windows Blue Accent)
  - Secondary: `#607d8b` (Slate Grey)
  - Background: `#f3f3f3` (Mica Alt Background)
  - Paper: `#ffffff` (Standard card surface)
- **Dark mode**:
  - Primary: `#60cdff` (Fluent Dark Blue Accent)
  - Secondary: `#b0bec5` (Soft grey)
  - Background: `#202020` (Fluent Dark Backdrop)
  - Paper: `#2d2d2d` (Fluent Card backdrop)

### 2. Integration & Registration
- Add `'win11'` to the `ThemeType` type definition union.
- Extend Redux AppState slice and useAppModel hook helper type definitions.
- Import and register light/dark themes in `src/assets/themes/index.ts`.

### 3. Windows 11 Component Showcase Replica Story
We will create a second Storybook story `Win11Showcase` in `src/components/ThemeProvider/index.stories.tsx`. This story will lay out component panels in a three-column desktop grid to closely match the provided showcase mockups:
- **Left Column Panels**: Buttons, Toggle & Selection, Navigation.
- **Center Column Panels**: Text & Typography, Breadcrumbs, Pagination, Tabs, Data Table, Context Menu.
- **Right Column Panels**: Input Fields, Alerts, Progress indicators (Linear/Circular/Indeterminate), Cards, Dialog/Modal.

## Risks / Trade-offs

- **Risk**: Missing type synchronization across store files.
- **Mitigation**: Update type declarations simultaneously in both `states/appState/index.ts` and `models/useAppModel/index.ts` to prevent typescript compilation errors.

## Reference Mockups

- **Windows 11 Theme (Dark)**:
  ![Windows 11 UI Theme (Dark)](/Volumes/Mauro/Documentos/web-development/open-spec-test/openspec/changes/add-win11-themes/assets/win11_dark.png)
- **Windows 11 Theme (Light)**:
  ![Windows 11 UI Theme (Light)](/Volumes/Mauro/Documentos/web-development/open-spec-test/openspec/changes/add-win11-themes/assets/win11_light.png)
