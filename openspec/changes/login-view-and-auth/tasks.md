## 1. Authentication State & Store Configurations

- [x] 1.1 Create `authState` model slice inside `apps/web/src/states/authState/` and integrate it into Redux store
- [x] 1.2 Configure Redux Persist inside `apps/web/src/store.ts` to persist `authState` and `appState`
- [x] 1.3 Update the root loader `apps/web/src/main.tsx` to wrap the tree with `PersistGate`

## 2. Login Page UI & Dashboard Views

- [x] 2.1 Create glassmorphic `LoginPage` component matching the Ebolt mockup inside `apps/web/src/pages/LoginPage/`
- [x] 2.2 Create empty `DashboardPage` component inside `apps/web/src/pages/DashboardPage/`

## 3. Router Guards & API Mocks

- [x] 3.1 Update router configurations in `apps/web/src/routes/index.tsx` to remove `HomePage`, set root `/` route to `LoginPage`, and add `/dashboard` route with auth state checks
- [x] 3.2 Add MSW handlers in `apps/web/src/mocks/handlers.ts` to mock the POST `/api/auth/login` endpoint
- [x] 3.3 Sync capabilities specifications to main spec files under `openspec/specs/`

## 4. Verification

- [x] 4.1 Verify all frontend unit and story test cases compile and run cleanly
