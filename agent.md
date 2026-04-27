# Specjal frontend architecture

This project is a React 18 + TypeScript + Vite SPA for a small restaurant website. It uses React Router for client-side navigation, TanStack React Query for async data, and TailwindCSS for styling.

## Folder responsibilities

```text
src/
  app/                    Application shell: router, providers, app bootstrap.
  pages/                  Route-level screens. Pages compose widgets and features.
  features/menu/          Menu feature: API access, hooks, feature UI, raw types, mapper.
  entities/menu-item/     Domain model for a normalized menu item.
  widgets/                Page sections composed from entities, features, and shared UI.
  shared/ui/              Reusable presentational UI primitives.
  shared/lib/             Cross-cutting utilities such as env, fetcher, and class merging.
```

## Architecture rules

- Keep routing and global providers in `src/app`.
- Keep route components in `src/pages`; pages should not contain data mapping logic.
- Keep business-oriented feature code in `src/features/<feature>`.
- Keep normalized domain types in `src/entities`.
- Keep reusable page sections in `src/widgets`.
- Keep UI primitives generic and app-agnostic in `src/shared/ui`.
- Do not expose raw API shapes directly to pages or widgets. Convert raw data through a mapper first.

## Adding a new feature

1. Create `src/features/<feature-name>`.
2. Add `api/` for network or mock access.
3. Add `types/` for raw external shapes.
4. Add `mapper/` when external data needs normalization.
5. Add `hooks/` for React Query usage.
6. Add `components/` for feature-specific UI.
7. Export only the public surface from each folder's `index.ts`.

Feature code may import from `entities` and `shared`, but `shared` must not import from features.

## Adding a new UI component

1. Create `src/shared/ui/<ComponentName>/<ComponentName>.tsx`.
2. Add `src/shared/ui/<ComponentName>/index.ts`.
3. Export it from `src/shared/ui/index.ts`.
4. Use Tailwind classes and `cn` for class merging.
5. Use `class-variance-authority` when the component has variants.
6. Keep component props typed with strict TypeScript and avoid `any`.

## Connecting Google Sheets later

The menu feature is already prepared for this path:

- `src/shared/lib/env` reads `VITE_GOOGLE_SHEETS_MENU_URL`.
- `src/shared/lib/fetcher` wraps JSON fetching and consistent error handling.
- `src/features/menu/api/menuApi.ts` uses mock data until the env URL exists.
- `src/features/menu/types/raw-menu-item.ts` describes the external sheet row shape.
- `src/features/menu/mapper/mapper.ts` converts raw rows into the `MenuItem` domain model.

When a published Google Sheet or API endpoint is ready, add the URL to `.env.local`:

```bash
VITE_GOOGLE_SHEETS_MENU_URL="https://example.com/menu.json"
```

If the sheet response shape changes, update only `RawMenuItem` and `mapMenuItem`. Pages, widgets, and entity components should continue to consume `MenuItem`.

## Coding conventions

- Use functional React components only.
- Keep TypeScript strict and do not use `any`.
- Prefer feature hooks for async state instead of fetching inside pages.
- Use React Query for server or external data.
- Use React Router links for SPA navigation.
- Keep props local and explicit; introduce context only when state needs to be shared broadly.
- Keep shared UI generic. Restaurant-specific wording belongs in pages, widgets, or features.
- Use path alias imports with `@/`.
- Keep comments rare and useful.
