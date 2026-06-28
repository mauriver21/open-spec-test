## Why

To support a modern, standard desktop aesthetic, we will add a new theme option `win11` with light and dark modes modeled after the official Windows 11 color palette and component styling. This expands our theme offerings and allows developers to view components in a clean, desktop-centric aesthetic.

## What Changes

- Create a new theme `win11` under `src/assets/themes/win11/` containing light and dark mode palette tokens.
- Register the `win11` theme in the global theme aggregator (`src/assets/themes/index.ts`) and extend the `ThemeType` and Redux state types.
- Add local translation entries in English and Spanish for the new `win11` theme selector option.
- Update the `developer-handbook-frontend` styling spec to document the new `win11` theme option.
- Create a second Storybook story for the `ThemeProvider` component (`apps/web/src/components/ThemeProvider/index.stories.tsx`) that replicates the visual layout grid, columns, and component sets shown in the Windows 11 showcase mockup images.

## Capabilities

### New Capabilities
<!-- None -->

### Modified Capabilities
- `developer-handbook-frontend`: Updating the styling and theme specifications to document the new `win11` theme.

## Impact

- `apps/web/src/assets/themes/win11/`: New directory containing light/dark mode tokens and index builder.
- `apps/web/src/assets/themes/index.ts`: Register `'win11'` in the `ThemeType` list and themes aggregator mapping.
- `apps/web/src/states/appState/index.ts` & `src/models/useAppModel/index.ts`: Update types to include `'win11'`.
- `apps/web/src/i18n/translations/en/common.json` & `es/common.json`: Add translations for the `win11` selector option.
- `apps/web/src/components/ThemeProvider/index.stories.tsx`: Add the `Win11Showcase` replica story.
- `openspec/specs/developer-handbook-frontend/styling.md`: Document the `win11` theme option.
