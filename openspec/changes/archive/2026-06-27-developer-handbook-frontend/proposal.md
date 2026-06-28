## Why

The current internationalization (i18n) setup relies on an external wrapper component from `reactjs-ui-core`. Removing `reactjs-ui-core` and implementing a custom `I18nProvider` boilerplate using the official `react-i18next` and `i18next` libraries reduces unnecessary external dependencies, increases transparency of the bootstrapping flow, and aligns with standard React localization patterns.

## What Changes

- Remove the `reactjs-ui-core` dependency from the frontend package.
- Rewrite the `I18nProvider` boilerplate in `src/components/I18nProvider/index.tsx` using official `react-i18next` (via `I18nextProvider`) and `i18next` setup.
- Sync the i18n initialization and reactive language-switching logic with the global Redux language state.
- Update the developer handbook documentation (`i18n.md` and other references) to reflect these architecture and boilerplate changes.

## Capabilities

### New Capabilities
<!-- None -->

### Modified Capabilities
- `developer-handbook-frontend`: Updating the internationalization architecture and boilerplate to use `react-i18next` and `i18next` directly, replacing `reactjs-ui-core`.

## Impact

- `apps/web/package.json`: Remove `reactjs-ui-core`.
- `apps/web/src/components/I18nProvider/index.tsx`: Redesigned to use `I18nextProvider` and manage `i18n` lifecycle reactions.
- `openspec/specs/developer-handbook-frontend/i18n.md`: Updated code snippet templates and architecture diagrams.
- `openspec/specs/developer-handbook-frontend/spec.md` (and other sub-specs): Reference to `reactjs-ui-core` is removed.
