## Context

We are introducing the `tahoe` theme to deliver a high-fidelity macOS Tahoe UI aesthetic. This design requires configuring color palettes, glassmorphism filters, smooth transitions, and distinct rounded components.

## Goals / Non-Goals

**Goals:**
- Implement the `tahoe` light and dark theme configurations in `apps/web/src/assets/themes/tahoe/`.
- Override MUI components (`MuiButton`, `MuiCard`, `MuiPaper`, `MuiAlert`, `MuiListItemButton`, `MuiOutlinedInput`) to match Tahoe's design system.
- Integrate the `tahoe` theme into the Redux state and selection options.
- Rename the existing Storybook showcase stories: `ThemeShowcase` to `BasicShowcase`, and `Win11Showcase` to `ExtendedShowcase` in `apps/web/src/components/ThemeProvider/index.stories.tsx`.

**Non-Goals:**
- Modifying other existing themes (default, ocean, win11).
- Modifying layout routing structures.

## Decisions

### 1. Global Component Overrides Layout
Define custom overrides within `apps/web/src/assets/themes/tahoe/index.ts`:
- **Button overrides (`MuiButton`)**:
  - `textTransform: 'none'`.
  - `borderRadius: '6px'`.
  - `transition: 'all 0.15s cubic-bezier(0.4, 0, 0.2, 1)'`.
- **Card overrides (`MuiCard` / `MuiPaper`)**:
  - `borderRadius: '12px'`.
  - Translucent overlays: `rgba(255, 255, 255, 0.65)` in light, `rgba(45, 45, 45, 0.65)` in dark.
  - Backdrop blur filter: `backdropFilter: 'blur(20px)'`.
  - Border outlines: `1px solid rgba(0, 0, 0, 0.08)` in light, `1px solid rgba(255, 255, 255, 0.08)` in dark.
- **Alert overrides (`MuiAlert`)**:
  - `borderRadius: '8px'`.
  - Outlined and standard alerts styled with thin borders and soft translucent backgrounds.
- **List Item Button overrides (`MuiListItemButton`)**:
  - Rounded border radius (`6px`).
  - Active selected item: blue background with white text (mimics macOS active side navigation).

### 2. Storybook Showcase Story Renaming
Rename the existing Storybook showcase stories: `ThemeShowcase` will become `BasicShowcase` (Basic Showcase), and `Win11Showcase` will become `ExtendedShowcase` (Extended Showcase). The macOS Tahoe theme can be selected dynamically in these showcase layouts when active.

## Risks / Trade-offs

- **[Risk] Performance hit due to multiple blur filters**  
  → *Mitigation*: Limit heavy `backdropFilter` usage to cards, papers, and modal dialog overlays, while keeping other items flat.
