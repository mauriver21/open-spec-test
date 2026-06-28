## Context

The application currently initializes themes in the store, but there are no controls allowing the user to select the active theme ('default', 'ocean') or toggle between light and dark modes. We need to introduce a new 'sunset' theme and implement a Theme Switcher component on the Home Page that modifies the Redux state reactively.

## Goals / Non-Goals

**Goals:**
- Add a new custom theme named `sunset` with carefully crafted light and dark warm palettes.
- Implement a Theme Selector UI component on the `HomePage` allowing the user to change the active theme (`default`, `ocean`, `sunset`) and toggle mode (`light`, `dark`).
- Ensure all UI text for theme selection uses `useTranslation`.

**Non-Goals:**
- Adding extra pages or routing.
- Changing state properties structure in `appState` slice.

## Decisions

### 1. Sunset Theme Colors
We will define:
- **Light mode**:
  - Primary: `#e65100` (Sunset Orange)
  - Secondary: `#d81b60` (Warm Pink)
  - Background: `#fff8e1` (Light Warm Amber)
- **Dark mode**:
  - Primary: `#ffb74d` (Soft Orange)
  - Secondary: `#f48fb1` (Soft Pink)
  - Background: `#263238` (Warm Dark Slate)

### 2. Redux Integration
- Use the `useAppModel` model helper to dispatch `setTheme` and `setMode` actions when the user interacts with the UI selector controls.

## Risks / Trade-offs

- **Risk**: Hardcoding style values in the switcher.
- **Mitigation**: Strictly use MUI system colors (e.g., `theme.palette.text.primary`) to prevent readability issues when switching modes.
