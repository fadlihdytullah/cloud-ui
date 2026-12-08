# Cloud UI

A shadcn registry on [Base UI](https://base-ui.com) for new Laravel Inertia and Next.js apps (React 19, Tailwind v4).
This repo is both the preview site and the registry: `/r/*.json` and the preview are built from the same files in `registry/`.

## Start an app

Pick one preset, once. Commit the app first so you can review what changed.

```bash
# Next.js (create-next-app with Tailwind)
npx shadcn@latest init https://<registry-domain>/r/base-next.json

# Laravel with the React starter kit
npx shadcn@latest init https://<registry-domain>/r/base-inertia.json --force --no-reinstall
```

It writes the design tokens, Inter, `lib/ui-router.tsx`, `lib/utils.ts`, `AGENTS.md` and the `@cloud-ui` registry in `components.json`.

Know before you run it:

- An existing `AGENTS.md` is replaced. Next.js adds its own block back on the next `next dev`.
- An existing `lib/utils.ts` is kept.
- The Laravel starter kit already has a `components.json` (hence `--force`) and lists `/AGENTS.md` in `.gitignore`. Remove that line, or the rules never reach your repo.
- The Laravel starter kit ships its own Radix components under `components/ui`. They stay until you replace them. Replacing them breaks the starter screens that still use `asChild` or `delayDuration`, so change those screens to `render` in the same commit. The new `Button` is `type="button"` by default, so also add `type="submit"` to every submit button: without it the form does nothing and no check warns you.
- Dark mode is the `dark` class on `<html>`. The Laravel starter kit already toggles it. In Next.js use `next-themes` with `attribute="class"`.

### Picked the wrong framework?

Only `ui-router` differs between the presets. Replace that one file:

```bash
npx shadcn@latest add @cloud-ui/ui-router-inertia --overwrite   # or ui-router-next
```

## Set up your AI agent

The preset already added the `@cloud-ui` registry to `components.json`:

```json
{ "registries": { "@cloud-ui": "https://<registry-domain>/r/{name}.json" } }
```

Give the agent the catalogue through the shadcn MCP server:

```bash
npx shadcn@latest mcp init --client claude   # or cursor, vscode, codex, opencode
```

For Claude Code that writes `.mcp.json`:

```json
{ "mcpServers": { "shadcn": { "command": "npx", "args": ["shadcn@latest", "mcp"] } } }
```

The rules are in `AGENTS.md`. Claude Code reads `CLAUDE.md`, so add one with the single line `@AGENTS.md`.

Then ask it "which components does @cloud-ui have?" to confirm it sees them.

## Add components

```bash
npx shadcn@latest add @cloud-ui/button
```

`button`, `input`, `select`, `switch`, `badge`, `card`, `dialog`, `dropdown-menu`, `tabs`, `table`, `toast`, `tooltip`.
Dependencies come with each one.

A file you changed is never replaced without asking. To take an update, read it first, then decide:

```bash
npx shadcn@latest add @cloud-ui/button --diff
```

## Page blocks

Blocks install into `components/blocks/`, so they never replace a file your app already has. Import them from `@/components/blocks/<name>`.

```bash
npx shadcn@latest add @cloud-ui/app-shell
```

Blocks come with the primitives they use. They need `lib/ui-router.tsx` from your base preset.

- `app-shell`: breadcrumb switcher, ⌘K search (Ctrl K outside Mac), horizontal tabs, sub-navigation that becomes a drawer on small screens. Menu items, switcher options and search results are props.
- `data-table`: sort, filters, search and page live in the URL (`?q=&status=&sort=-amount&page=2`). The block draws what you pass in; your server does the query. `sort` and `page` are reserved filter names. Pass other parameters the page needs, such as `{ tab: "invoices" }`, as `query` so links keep them.

```tsx
<DataTable label="Invoices" columns={columns} rowKey={(row) => row.id} rows={rows} total={total} page={page} pageSize={20} sort={sort} filters={{ q, status }} />
```

In Next.js, `columns` holds functions, so declare them in a client component and pass it the rows from the server page. Reading `searchParams` there needs a `<Suspense>` boundary when `cacheComponents` is on.

`data-table` needs `useNavigate`. An app set up before it existed updates the adapter once:

```bash
npx shadcn@latest add @cloud-ui/ui-router-next --overwrite   # or ui-router-inertia
```

- `settings-form`: `SettingsForm` shows a dark save bar only while there are changes, `SettingsSection` groups fields, and `useSettingsForm` handles the values.

```tsx
const form = useSettingsForm(workspace, async (values) => {
  const response = await fetch("/api/workspace", { method: "PUT", body: JSON.stringify(values) })
  if (!response.ok) throw new Error("The workspace could not be saved.")
})

<SettingsForm dirty={form.dirty} saving={form.saving} error={form.error} onSave={form.save} onCancel={form.cancel}>
  <SettingsSection title="Workspace">…</SettingsSection>
</SettingsForm>
```

The save function must return a promise that rejects when saving fails. The message of a thrown `Error` is shown to the user, so write it for them. An error thrown inside a Next.js server action shows a general message instead; to show your own, return it from the action and throw it in the client. The first values are kept as the baseline; give the component a `key={record.id}` when it edits another record. With Inertia, do not call `router.put` inside the hook: it returns no promise. Pass `useForm` state instead:

```tsx
const form = useForm(workspace)

<SettingsForm
  dirty={form.isDirty}
  saving={form.processing}
  error={Object.values(form.errors)[0]}
  onSave={() => {
    const sent = form.data
    form.put("/workspace", { onSuccess: () => form.setDefaults(sent) })
  }}
  onCancel={() => form.resetAndClearErrors()}
>
```

- `login-form`: the screen only. Your app signs the user in through `onSubmit` and passes back `error`. While the returned promise is pending (or `loading` is true) it cannot be submitted again.

```tsx
// Next.js: signIn is yours
<LoginForm error={error} onSubmit={async (values) => setError(await signIn(values))} />

// Inertia
<LoginForm
  error={errors.email}
  onSubmit={(values) => new Promise<void>((done) => router.post("/login", values, { onFinish: () => done() }))}
/>
```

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

To check screens an agent wrote in an app, run `node scripts/check-rules.mjs --app <their files>` from a clone.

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
