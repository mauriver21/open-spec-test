## Context

We are expanding the `win11` theme definition to modify not just the color palette, but also global component styling such as custom border radii, non-all-caps button text transformations, subtle flat shadows, thin transparency borders, input field layouts, and alert banners to accurately mirror the Windows 11 Fluent design mockup images.

## Goals / Non-Goals

**Goals:**
- Implement MUI component style overrides (`components` property inside `createTheme`) for the `win11` theme.
- Add specific styling overrides for `MuiButton`, `MuiCard`, `MuiTextField`, `MuiAlert`, and `MuiListItemButton`.
- Configure custom border-radii (`4px` for buttons/inputs, `8px` for cards/papers) and flat fluent shadows.

**Non-Goals:**
- Changing state models or page structures.

## Decisions

### 1. Global Component Overrides Layout
We will declare custom MUI overrides within `src/assets/themes/win11/index.ts`. Since MUI allows merging component overrides, we will configure them directly inside `win11LightTheme` and `win11DarkTheme` using:
- **Button overrides (`MuiButton`)**:
  - `textTransform: 'none'` (no forced uppercase, matches mocks).
  - `borderRadius: '4px'` for buttons and small inputs.
- **Card overrides (`MuiCard`)**:
  - `borderRadius: '8px'` for cards, papers, and popups.
  - Border thickness: `1px solid` with low opacity color.
- **Alert overrides (`MuiAlert`)**:
  - Rounded border radius of `6px`.
  - Transparent overlay backgrounds (with low-alpha alert colors) and solid thin borders.
- **List Item Button overrides (`MuiListItemButton`)**:
  - Styled with Fluent selection indicators (e.g. rounded focus highlights and blue accent vertical indicator block on the active selected menu option).

### 2. Styling Spec Updates
Update the styling reference documentation (`specs/developer-handbook-frontend/styling.md`) to guide developers on utilizing custom component overrides in new themes.

### 3. Storybook Showcase Story Alignment
To ensure the `Win11Showcase` story matches the mockups visually:
- Update layout container spacing and outer paddings.
- Structure cards with Fluent borders and clear category subtitles.
- Refine the custom vertical Navigation list to match the visual hover/selected styles in the mocks.
- Ensure progress indicators, text fields, and modal containers match the visual alignments exactly.

## Risks / Trade-offs

- **Risk**: Overriding component styles globally might break alignment or text sizing in other pages.
- **Mitigation**: Confine all component style overrides strictly to the `win11LightTheme` and `win11DarkTheme` configuration declarations so other themes (`default`, `ocean`, `sunset`) remain unaffected.
