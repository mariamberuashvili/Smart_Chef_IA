# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository structure

This is a monorepo with two independent projects:

- `frontend/` — Angular 21 web app (SmartChef AI). Fully scaffolded and active.
- `backend/` — Python/FastAPI service. **Not implemented yet**: only `requirements.txt` and a `venv/` exist, no source code. Planned stack (from `requirements.txt`): FastAPI, uvicorn, pydantic, Groq SDK (LLM calls), pytest/pytest-asyncio.

All commands below assume `frontend/` as the working directory unless noted otherwise.

## Commands (frontend)

```bash
cd frontend
npm install        # install dependencies
npm start           # ng serve — dev server at http://localhost:4200
npm run build        # ng build (production config: budgets, hashed output, service worker)
npm test           # ng test — runs unit tests via Vitest (jsdom)
```

Running a single test file or test name:

```bash
npx ng test --include src/app/features/home/home.spec.ts
npx ng test --filter "^App"
```

There is no configured lint script; formatting is via Prettier (`frontend/.prettierrc`: single quotes, 100 print width, Angular parser for HTML).

## Frontend architecture

Angular 21, standalone components only (no NgModules), signal-based state (`signal`/`computed`/`effect`, `input()`/`output()`). Routes are lazy-loaded via `loadComponent` in `src/app/app.routes.ts`; there's no route guard/resolver layer yet — auth-gating, if any, happens inside components via `AuthService`.

- `src/app/core/` — app-wide singletons (`providedIn: 'root'`):
  - `services/auth.service.ts` — wraps Firebase Auth (`firebase/auth`), exposes `user`/`isAuthenticated` signals, and normalizes Firebase error codes into i18n keys via `AuthActionError`.
  - `services/theme.service.ts` — light/dark theme, persisted to `localStorage`, toggled via a `dark-theme` class on `<html>`.
  - `services/language.service.ts` — active locale (`es`/`en`/`ca`), drives `@ngx-translate/core` and persists to `localStorage`. Default/fallback locale is `es`.
  - `config/firebase.config.ts` — initializes the Firebase app. Config keys are intentionally public (client-side Firebase config is not a secret; access control is via Firebase Security Rules).
- `src/app/features/` — one folder per routed page (`home`, `recipes`, `favorites`, `about`, `contact`, `privacy`, `terms`, `help`, `not-found`, and `auth/{login,register,recover-password}`). Each is a standalone component with its own `.ts`/`.html`/`.scss`.
- `src/app/layout/` — app shell chrome: `navbar`, `sidebar`, `mobile-nav`, `footer`, plus `nav-links.ts` for the shared nav item list.
- `src/app/shared/ui/` — design-system component library wrapping Angular Material (`button`, `input`, `card`, `chip`, `badge`, `avatar`, `dialog`, `empty-state`, `fab`, `loader`, `spinner`, `search-bar`, `placeholder-page`). Prefer these over raw `mat-*` elements in feature code. `dialog/dialog.service.ts` provides an imperative API for opening the shared `Dialog`/`ConfirmDialog` components.
- `src/app/shared/animations/animations.ts` — reusable Angular animation triggers.
- `src/styles/` — SCSS design tokens (`_colors`, `_typography`, `_spacing`, `_radius`, `_shadows`, `_breakpoints`, `_theme`), imported by `src/styles.scss` and component styles.
- `public/i18n/{es,en,ca}.json` — translation catalogs loaded at runtime by `provideTranslateHttpLoader` (prefix `/i18n/`).
- PWA: `provideServiceWorker` is enabled in production only (`ngsw-worker.js`, config in `ngsw-config.json`).

`app.config.ts` is the single place providers are registered (router, HttpClient, animations, translate, Material icon defaults, service worker) — add new app-wide providers there.

TypeScript is in strict mode with `strictTemplates`, `strictInjectionParameters`, and `strictInputAccessModifiers` enabled — keep new code compliant rather than opting out.
