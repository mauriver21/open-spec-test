## Context

We are replacing the root `HomePage` with a generic Login view styled after the Ebolt design mockup. This view will integrate session persistence using Redux Persist and direct authenticated users to a Dashboard layout.

## Goals / Non-Goals

**Goals:**
- Create LoginPage component with glassmorphic cards, input boxes, button transitions, and social provider icons.
- Copy mock image `/Users/mauriver/.gemini/antigravity-ide/brain/3e631fa3-f032-4806-a28d-b240d28228f6/media__1782660530433.png` to change assets.
- Remove `HomePage` from routing and set `LoginPage` as `/` root path.
- Build empty `DashboardPage` at `/dashboard`.
- Persist authenticated user session with `redux-persist` saved in `localStorage`.
- Mock POST `/api/auth/login` using MSW.

**Non-Goals:**
- Implementing production databases or JWT signature validation.
- Implementing third-party social OAuth redirect logins (buttons are purely representational).

## Decisions

### 1. Store Persister Setup
In `apps/web/src/store.ts`:
- Configure `redux-persist` using `redux-persist/lib/storage` engine.
- Whitelist `authState` or `appState` to persist the session.
- Add `PersistGate` wrapper inside `src/main.tsx` to delay rendering until state rehydration completes.

### 2. Glassmorphic Login Aesthetics
In `apps/web/src/pages/LoginPage/index.tsx`:
- Render background sky image.
- Render central Card with:
  - `backdropFilter: 'blur(30px)'`.
  - `backgroundColor: 'rgba(255, 255, 255, 0.4)'`.
  - Thin borders and drop-shadows reflecting the Ebolt layout.
  - Form validation for Email and Password inputs.

### 3. Route Guard & Redirection Hooks
In `apps/web/src/routes/index.tsx` and custom hooks:
- Unauthenticated users attempting to access `/dashboard` are redirected to `/`.
- Authenticated users attempting to access `/` are automatically redirected to `/dashboard`.

### 4. MSW Authentication Handlers
In `apps/web/src/mocks/handlers.ts`:
- Intercept `POST /api/auth/login`.
- If credentials are provided, return a mock user profile containing token and username.

## Risks / Trade-offs

- **[Risk] State rehydration delay**  
  → *Mitigation*: Configure `PersistGate` with `loading={null}` or a lightweight splash loader.
