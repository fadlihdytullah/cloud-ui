# Contributing

Issues and pull requests are welcome.

1. Fork, branch from `main`, and run `pnpm install && pnpm dev`.
2. Keep to the rules `pnpm check` enforces: semantic tokens only, Base UI `render` instead of a slot prop, navigation through `ui-router`, and no transition over 300 ms.
3. A new component touches eight places (file, catalogue, demo, docs, icon, tests, README table, `AGENTS.md`). `CLAUDE.md` lists them, so an AI agent can do it too.
4. Write commits as [Conventional Commits](https://www.conventionalcommits.org) (`feat:`, `fix:`, `docs:`): release-please turns them into the changelog.
5. Open the pull request against `main`. `pnpm check` must pass, and every box in the data-leak checklist must be ticked, because the repo and its preview are public.

## Develop

```bash
pnpm install
pnpm dev      # builds the registry, then serves the preview on http://localhost:3000
pnpm check    # rules, typecheck, tests, registry build, preview build and a check that every demo rendered
```

| Path | What lives there |
| --- | --- |
| `registry.json` | The item catalogue |
| `registry/` | Source files that ship to apps |
| `registry/base/theme.json` | Design tokens, used by both presets and the preview |
| `app/` | Preview site |

To check screens an agent wrote in an app, run `node scripts/check-rules.mjs --app <their files>` from a clone. It catches the common slips, not every one: a component re-made under another name or a named colour still needs a reader.

## Registry address

Built manifests point at their own address. It is picked in this order:

1. `REGISTRY_URL`
2. `VERCEL_PROJECT_PRODUCTION_URL` (set by Vercel)
3. `http://localhost:3000`

## Deploy

Vercel builds `main` for production and every pull request for a preview.
Its build command is `pnpm check` (see `vercel.json`), so a failing rule, typecheck or build stops the deploy and the last good production stays live.
GitHub Actions runs the same command plus `pnpm audit`.

When connecting the Vercel project, set `ENABLE_EXPERIMENTAL_COREPACK=1` so the build uses the pnpm version in `package.json`. Without it Vercel falls back to an older pnpm that may ignore the lockfile.

## If the hosted registry is down

Serve it from a clone:

```bash
git clone https://github.com/fadlihdytullah/cloud-ui.git && cd cloud-ui
pnpm install && pnpm build && pnpm start
```

The registry is now on `http://localhost:3000/r/{name}.json`.
In the app, point `registries["@cloud-ui"]` in `components.json` there, and put the old address back afterwards.

## Rollback

- Fast: in Vercel, promote the previous production deployment.
- Permanent: `git revert` the bad change and release it. Never rewrite `main`.

Apps own the code they copied, so a registry rollback changes nothing in a running app.
An app that already pulled a broken item pulls the fixed one again and reviews the diff.

