## Why

Currently, our application supports default, ocean, sunset, and Windows 11 themes. To deliver a macOS Tahoe design aesthetic with modern rounded styling, smooth transitions, and distinct glassmorphism, we must introduce the macOS Tahoe UI theme configurations (light and dark modes) and configure their component-specific styling rules.

## What Changes

- Create a new theme `tahoe` under `apps/web/src/assets/themes/tahoe/` with light and dark palette configurations.
- Extend `apps/web/src/assets/themes/index.ts` to register and export the new `tahoe` theme.
- Add macOS Tahoe styling rules: rounded card corners (12px), smooth transitions, translucent glass-like background fills, and distinct shadow elevations.
- Rename existing Storybook showcase stories: `ThemeShowcase` to `BasicShowcase`, and `Win11Showcase` to `ExtendedShowcase` in `apps/web/src/components/ThemeProvider/index.stories.tsx`.
- Save the provided mockup images to the change's assets directory for high-fidelity reference.

## Capabilities

### New Capabilities
<!-- None -->

### Modified Capabilities
- `developer-handbook-frontend`: Add specifications for macOS Tahoe UI theme, borders, backgrounds, and transition configurations.

## Impact

- `apps/web/src/assets/themes/tahoe/`: New theme definition folder.
- `apps/web/src/assets/themes/index.ts`: Register the `tahoe` theme.
- `apps/web/src/components/ThemeProvider/index.stories.tsx`: Rename existing showcase stories to BasicShowcase and ExtendedShowcase.
- `openspec/specs/developer-handbook-frontend/spec.md`: Update main specs with Tahoe theme requirements.
