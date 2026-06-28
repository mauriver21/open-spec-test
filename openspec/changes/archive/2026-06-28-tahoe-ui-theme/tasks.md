## 1. Configure macOS Tahoe MUI Theme Overrides

- [x] 1.1 Create `tahoe` theme folder with light/dark palettes under `apps/web/src/assets/themes/tahoe/`
- [x] 1.2 Override `MuiButton` styles to use a 6px border-radius, disable forced capitalization, and define smooth active transitions in `apps/web/src/assets/themes/tahoe/index.ts`
- [x] 1.3 Override `MuiCard` and `MuiPaper` styles to configure 12px border-radius, translucent backgrounds, and backdrop blur filters in `apps/web/src/assets/themes/tahoe/index.ts`
- [x] 1.4 Override `MuiAlert` styles to configure 8px border-radius and translucent background overlays in `apps/web/src/assets/themes/tahoe/index.ts`
- [x] 1.5 Override `MuiListItemButton` styles to add rounded active selection highlights with system blue backgrounds in `apps/web/src/assets/themes/tahoe/index.ts`
- [x] 1.6 Register and export the new `tahoe` theme configurations in `apps/web/src/assets/themes/index.ts`

## 2. Showcase Story and UI Integration

- [x] 2.1 Rename the existing showcase stories in `apps/web/src/components/ThemeProvider/index.stories.tsx`: `ThemeShowcase` to `BasicShowcase` (Basic Showcase), and `Win11Showcase` to `ExtendedShowcase` (Extended Showcase)
- [x] 2.2 Update capabilities specifications in `openspec/specs/developer-handbook-frontend/` by syncing specifications delta files

## 3. Verification

- [x] 3.1 Verify implementation changes by compiling the workspace successfully
