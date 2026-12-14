<img src="app/icon.svg" width="40" height="40" alt="">

# Cloud UI

An open-source shadcn registry on [Base UI](https://base-ui.com) for Laravel Inertia and Next.js apps (React 19, Tailwind v4). MIT licensed.

You copy the code into your app with the shadcn CLI and own it from there. There is no npm package to keep up with.

- 28 components and 6 page blocks (app shells, user menu, data table, settings form, login form) in one quiet, compact visual language, light and dark.
- One router adapter (`lib/ui-router.tsx`) is the only file that differs between Next.js and Laravel.
- Made for AI agents: an `AGENTS.md` rulebook ships with the preset, every component has examples the shadcn MCP server can pull, and the docs serve `llms.txt`.

This repo is both the docs site and the registry: `/r/*.json` and the docs are built from the same files in `registry/`.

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
- The Laravel starter kit ships its own Radix components. Cloud UI's replace them, and a few starter screens need editing afterwards, including submit buttons that otherwise do nothing without any error. Follow "Laravel React starter kit: adapt once" at the end of the `AGENTS.md` you just got.
- Dark mode is the `dark` class on `<html>`. The Laravel starter kit already toggles it. In Next.js: `pnpm add next-themes`, put `suppressHydrationWarning` on `<html>` and wrap the body in `<ThemeProvider attribute="class">`.

### Already set up before the redesign?

The components use tokens the old preset did not have (`frame`, `inset`, `hover`, `pressed`, `tonal`, `tonal-hover`, `solid`, `solid-foreground`, `shade`). Run the same `init` once more to take the new tokens, then update components with `--diff` as described under Add components.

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

It adds `shadcn` as a dev dependency. For Claude Code it also writes `.mcp.json`:

```json
{ "mcpServers": { "shadcn": { "command": "npx", "args": ["shadcn@latest", "mcp"] } } }
```

The rules are in `AGENTS.md`. Claude Code reads `CLAUDE.md`, so add one with the single line `@AGENTS.md`.

Then ask it "which components does @cloud-ui have?" to confirm it sees them.

Every component has examples the agent can pull: `<name>-demo`, plus `<name>-demo-<case>` (for example `@cloud-ui/dialog-demo-controlled`). They are the docs examples, built from `app/(docs)/_docs`.

Agents without MCP can read `/llms.txt`, or `/llms-full.txt` for the rules and every component's usage, guidelines and examples in one file.

## Add components

```bash
npx shadcn@latest add @cloud-ui/button
```

| Group | Components |
| --- | --- |
| Actions | `button`, `toggle-group`, `dropdown-menu` |
| Forms | `field`, `input`, `password-input`, `textarea`, `select`, `combobox`, `checkbox`, `radio-group`, `switch` |
| Overlays | `dialog`, `alert-dialog`, `sheet`, `popover`, `tooltip` |
| Feedback | `alert`, `toast`, `empty`, `skeleton`, `badge` |
| Data | `table`, `description-list`, `card`, `item`, `avatar`, `tabs` |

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

```tsx
<AppShell
  brand={<span className="font-semibold">Acme</span>}
  breadcrumbs={[{ label: "Harbor", href: "/harbor", options: [{ label: "Oru", href: "/oru" }] }]}
  tabs={[{ label: "Projects", href: "/projects" }]}
  subNav={[{ label: "Workspace", items: [{ label: "General", href: "/settings" }] }]}
  searchItems={[{ label: "Projects", href: "/projects" }]}
  actions={<UserMenu variant="avatar" user={user} onSignOut={signOut} />}
>
  {children}
</AppShell>
```

- `sidebar-shell`: a left sidebar with grouped sections, icons and counts, an account menu at the bottom, and breadcrumbs above the page. On small screens the sidebar becomes a drawer. Use it instead of `app-shell` when the app has many sections.

```tsx
<SidebarShell
  brand={<span className="px-1.5 text-sm font-semibold">Ledger</span>}
  nav={[
    { items: [{ label: "Dashboard", href: "/", icon: <HomeIcon /> }] },
    { label: "Sales", items: [{ label: "Customers", href: "/customers", icon: <UsersIcon />, badge: 128 }] },
  ]}
  footer={<UserMenu user={user} items={[{ label: "Settings", href: "/settings" }]} onSignOut={signOut} />}
  breadcrumbs={[{ label: "Customers", href: "/customers" }, { label: "Oru Studio" }]}
  actions={<Button variant="primary">New invoice</Button>}
>
  {children}
</SidebarShell>
```

- `user-menu`: the signed-in account. `variant="row"` (default) shows avatar, name and email for the sidebar footer; `variant="avatar"` is the avatar alone for a top bar. `items` are links; `onSignOut` runs your sign-out, for example `() => router.post(logout())` in Laravel.

- `data-table`: sort, filters, search and page live in the URL (`?q=&status=&sort=-amount&page=2`). The block draws what you pass in; your server does the query. `sort` and `page` are reserved filter names. Pass other parameters the page needs, such as `{ tab: "invoices" }`, as `query` so links keep them.

```tsx
const columns: DataTableColumn<Invoice>[] = [
  { key: "customer", header: "Customer", sortable: true },
  { key: "amount", header: "Amount", sortable: true, align: "right", cell: (row) => money(row.amount) },
]

<DataTable
  label="Invoices" columns={columns} rowKey={(row) => row.id}
  rows={rows} total={total} page={page} pageSize={20} sort={sort} filters={{ q, status }}
  searchPlaceholder="Search invoices"
  filterOptions={[{ key: "status", label: "Status", options: [{ value: "paid", label: "Paid" }] }]}
/>
```

The search box and filters only show when you pass `searchPlaceholder` and `filterOptions`; the search value is the `q` filter. On the server, accept only the columns you list for `sort` and clamp `page`: both come from the address bar.

In Next.js, `columns` holds functions, so declare them in a client component and pass it the rows from the server page. Reading `searchParams` there needs a `<Suspense>` boundary when `cacheComponents` is on.

`data-table` needs `useNavigate`. An app set up before it existed updates the adapter once:

```bash
npx shadcn@latest add @cloud-ui/ui-router-next --overwrite   # or ui-router-inertia
```

- `settings-form`: `SettingsForm` shows a dark save bar only while there are changes, `SettingsSection` is one grouped card, `SettingsRow` is a row in it (label and description left, control right), and `useSettingsForm` handles the values.

```tsx
const form = useSettingsForm(workspace, async (values) => {
  const response = await fetch("/api/workspace", { method: "PUT", body: JSON.stringify(values) })
  if (!response.ok) throw new Error("The workspace could not be saved.")
})

<SettingsForm dirty={form.dirty} saving={form.saving} error={form.error} onSave={form.save} onCancel={form.cancel}>
  <SettingsSection title="Workspace">
    <SettingsRow label="Name"><Input … /></SettingsRow>
  </SettingsSection>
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

// Inertia: router from "@inertiajs/react", errors from usePage().props
<LoginForm
  error={errors.email}
  onSubmit={(values) => new Promise<void>((done) => router.post("/login", values, { onFinish: () => done() }))}
/>
```

## Contributing

Issues and pull requests are welcome.

1. Fork, branch from `main`, and run `pnpm install && pnpm dev`.
2. Keep to the rules `pnpm check` enforces: semantic tokens only, Base UI `render` instead of a slot prop, navigation through `ui-router`, and no transition over 300 ms.
3. A new component touches eight places (file, catalogue, demo, docs, icon, tests, README, `AGENTS.md`). `CLAUDE.md` lists them, so an AI agent can do it too.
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

## Credits

Built on [Base UI](https://base-ui.com), the [shadcn CLI and registry](https://ui.shadcn.com), [Tailwind CSS](https://tailwindcss.com), [Lucide](https://lucide.dev) icons and the [Inter](https://rsms.me/inter/) typeface.

## License

[MIT](LICENSE). Code you copy into your app is yours to change.
