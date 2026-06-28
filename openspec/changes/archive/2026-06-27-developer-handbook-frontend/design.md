## Context

The current internationalization setup uses `I18nProvider` from `reactjs-ui-core` which encapsulates the initialization of `i18next` and the reactive language changing logic. To eliminate this dependency, we need to design a custom `I18nProvider` component locally in our codebase that achieves the same functionality using official `react-i18next` and `i18next` APIs directly.

## Goals / Non-Goals

**Goals:**
- Eliminate the dependency on `reactjs-ui-core` in `apps/web`.
- Implement `I18nProvider` in `apps/web/src/components/I18nProvider/index.tsx` using native `react-i18next` elements.
- Ensure language changes in the Redux store are dynamically propagated to the `i18n` engine, updating UI components reactively.
- Update the documentation in the developer handbook (`i18n.md` and related specs) to reflect the new boilerplate.

**Non-Goals:**
- Altering the directory structure of translation files (`src/i18n/translations/**`).
- Changing the Redux state structure (`selectedLang` state).
- Changing the component translation hook usage (`useTranslation`).

## Decisions

### 1. Custom I18nProvider with useMemo Shared Instance Initialization
We will create a local `I18nProvider` component that:
- Initializes the shared `i18n` instance directly inside a `useMemo` block with an empty dependency array (`[]`), passing the `resources` object directly to `.init()`.
- Synchronizes the current language using a `useEffect` tracking `appState.selectedLang`.
- Wraps the children in `I18nextProvider` using the shared `i18n` instance.

### 2. Dependency Cleanup
- Remove `reactjs-ui-core` from dependencies in `apps/web/package.json`.

## Risks / Trade-offs

- **Risk**: Missing translation resources if dynamic registration runs after component mounting.
- **Mitigation**: Perform initialization synchronously outside the component or ensure resource bundling in `useEffect` is robust.
