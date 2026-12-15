# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Cloud UI is a shadcn registry on Base UI (not Radix) for Next.js and Laravel Inertia apps (React 19, Tailwind v4). This one repo is both the registry (`/r/*.json`) and its docs/preview site; both are built from `registry/`.

## Commands

```bash
pnpm dev                 # builds the registry, then next dev on :3000
pnpm check               # rules + typecheck + vitest + registry build + next build + preview check (CI and Vercel run this)
pnpm test                # vitest (jsdom), tests/**/*.test.tsx
pnpm vitest run tests/components.test.tsx -t "password"   # one file / one test
pnpm typecheck
pnpm rules               # scripts/check-rules.mjs over registry/
node scripts/check-rules.mjs --app <files>                # stricter app rules for example pages or app code
pnpm registry:build      # regenerate public/r and app/tokens.generated.css only
```

`pnpm check` and `pnpm dev` can run together: dev writes to `.next/dev`.

## How the pieces fit

- `registry.json` is the catalogue. Items are `registry:base` presets (`base-next`, `base-inertia`), `ui-router-*` adapters, `registry:ui` primitives, and `registry:block` blocks.
- `registry/base/theme.json` is the single source of design tokens (`cssVars.light`, `cssVars.dark`, `cssVars.theme`, plus base `css`). `scripts/build-registry.mjs` merges it into the base presets, runs `shadcn build` into `public/r/`, and writes `app/tokens.generated.css` for the preview. Every light token automatically becomes a `--color-*` Tailwind colour. Never edit the generated files (`public/r/`, `app/tokens.generated.css` and `.registry.build.json` are gitignored).
- Manifest URLs use `__REGISTRY_URL__`, resolved from `REGISTRY_URL`, then `VERCEL_PROJECT_PRODUCTION_URL`, then localhost.
- `registry/base/AGENTS.md` is the agent rulebook shipped into consumer apps as `~/AGENTS.md`. Keep it in sync with component APIs. The root `/AGENTS.md` is written by `next dev` and is gitignored.
- The tsconfig paths make the preview import registry files exactly as an app would: `@/components/ui/*` → `registry/ui/*`, `@/lib/utils` → `registry/lib/utils`, `@/lib/ui-router` → `registry/adapters/next/ui-router`.
- Navigation in registry code goes only through `@/lib/ui-router` (`AppLink`, `useActivePath`, `useNavigate`). The Next and Inertia adapters are the only framework-specific files, and only they may use raw `<a>` or framework routers.
- Preview site:
  - `app/(docs)/` is the docs shell; its nav is derived from `registry.json`.
  - `app/demos.tsx` holds one demo per primitive (`data-demo`).
  - `app/(docs)/_docs/<name>/` holds each component's docs: example files plus `index.ts` (usage, API, guidelines). `build-registry.mjs` also publishes every example as a `registry:example` item (`<name>-demo`, `<name>-demo-<slug>`), and `app/llms-full.txt` serves them as text.
  - `app/blocks/*/preview.tsx` renders blocks (`data-block`).
  - Charts live in `registry/charts/` (`@/components/charts/*`) and are listed in `app/(docs)/docs/charts/gallery.ts`; `build-registry.mjs` reads that list and publishes each as `chart-<slug>`. Adding a chart means a file plus a gallery line.
  - Sample pages live in `registry/pages/` (`@/components/pages/*`); `app/examples/*` are thin Next entries for them and `registry/pages/inertia/` the Laravel entries. `build-registry.mjs` publishes each as `<name>-page` and `<name>-page-inertia`. Docs show them inside an iframe "virtual screen" (`app/(docs)/screen.tsx`).
  - `scripts/check-preview.mjs` fails the build if any primitive or block marker renders empty.

## Rules the checks enforce

`scripts/check-rules.mjs` (tested by `tests/rules.test.tsx`) bans:

- In registry files:
  - hex/rgb colours and Tailwind palette classes (use semantic tokens);
  - `asChild` and Radix imports (Base UI uses `render`);
  - raw `<a>` outside adapters;
  - `transition-all`, `ease-in`, `ease-linear` and durations over 300ms.
- With `--app`, additionally:
  - raw `button`/`input`/`select`/`table`/`dialog`/`textarea`;
  - redefining any registry component name.

Sample pages (`registry/pages`, `app/examples`) should pass `--app`.

## Adding or renaming a primitive

Touch all of these, or `pnpm check` fails or the docs drift:

1. `registry/ui/<name>.tsx`
2. its `registry.json` entry, with correct `dependencies` and `registryDependencies` (for example `@cloud-ui/button`)
3. a demo in `app/demos.tsx`
4. an icon in `app/(docs)/icons.tsx`
5. the name in the component-name regex in `scripts/check-rules.mjs`
6. the primitive count in `tests/components.test.tsx`
7. the README components table
8. guidance in `registry/base/AGENTS.md`

A new block touches `registry/blocks/<name>.tsx`, its `registry.json` entry, `app/blocks/<name>/page.tsx` (with `data-block`) and `preview.tsx`, an icon, the name regex in `scripts/check-rules.mjs`, the block count in `tests/blocks.test.tsx`, the README table, `docs/blocks.md` and `registry/base/AGENTS.md`.

New tokens go in `theme.json` (light and dark).

## Design conventions (see `.stitch/DESIGN.md` for the full system)

- **Button variants:** `primary` (solid neutral) for the one main action, `default` (tonal), `outline`, `ghost`, `destructive` (only the confirm inside an `AlertDialog`), `link`. There is no coloured button; cobalt `primary` colour is for focus, selection and switches.
- **Heights:** buttons and fields are both 28px on desktop and 40px on coarse pointers.
- **Radius:** controls `rounded-md`, small controls and items inside popups `rounded-sm`, surfaces and popups `rounded-lg`, dialogs and frames `rounded-xl`.
- **Titled lists:** use `Card variant="framed"` with `Item` rows in its inset `CardContent`. `SettingsSection` and `SettingsRow` are built on these, and the rows use `Field` so the label and description reach the control.
- **Motion:**
  - The default transition easing is the strong `ease-out` curve; sheets use `ease-drawer`.
  - Popups enter from scale 0.97 at `origin-(--transform-origin)`, and exits are faster than enters.
  - Press feedback is `active:scale-[0.97]`.
  - Reduced motion is handled globally in `theme.json`.
- **Icons:** `lucide-react`, drawn at stroke 1.75 by the base CSS; don't pass `strokeWidth`.
- **Server pages:** files using Base UI are `"use client"`, so a helper exported from them (for example `initials` from `avatar`) cannot be called from a server page.

## Releases

- Pushing to `main` runs release-please and a Vercel production deploy. Vercel's build command is `pnpm check`.
- A `develop` branch is kept in sync with `main` by a workflow.
- Conventional Commits drive the changelog.
