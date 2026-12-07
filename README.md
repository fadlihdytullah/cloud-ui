# Cloud UI

A shadcn registry on [Base UI](https://base-ui.com) for new Laravel Inertia and Next.js apps (React 19, Tailwind v4).
This repo is both the preview site and the registry: `/r/*.json` and the preview are built from the same files in `registry/`.

## Develop

```bash
pnpm install
pnpm dev      # builds the registry, then serves the preview on http://localhost:3000
pnpm check    # rules, typecheck, registry build, preview build
```

| Path | What lives there |
| --- | --- |
| `registry.json` | The item catalogue |
| `registry/` | Source files that ship to apps |
| `registry/base/theme.json` | Design tokens, used by both presets and the preview |
| `app/` | Preview site |

## Registry address

Built manifests point at their own address. It is picked in this order:

1. `REGISTRY_URL`
2. `VERCEL_PROJECT_PRODUCTION_URL` (set by Vercel)
3. `http://localhost:3000`

## Deploy

Vercel builds `main` for production and every pull request for a preview.
Its build command is `pnpm check` (see `vercel.json`), so a failing rule, typecheck or build stops the deploy and the last good production stays live.
GitHub Actions runs the same command plus `pnpm audit`.

When connecting the Vercel project, set `ENABLE_EXPERIMENTAL_COREPACK=1` so the build uses the pnpm version in `package.json`.

Go public only after the data-leak checklist in the pull request template passes for the whole history.

## If the hosted registry is down

Serve it from a clone:

```bash
git clone <this repo> cloud-ui && cd cloud-ui
pnpm install && pnpm build && pnpm start
```

The registry is now on `http://localhost:3000/r/{name}.json`.
In the app, point `registries["@cloud-ui"]` in `components.json` there, and put the old address back afterwards.

## Rollback

- Fast: in Vercel, promote the previous production deployment.
- Permanent: `git revert` the bad change and release it. Never rewrite `main`.

Apps own the code they copied, so a registry rollback changes nothing in a running app.
An app that already pulled a broken item pulls the fixed one again and reviews the diff.
