# Page blocks

Usage notes for each block. Install with `npx shadcn@latest add @cloud-ui/<name>`; see the [README](../README.md) for setup.

Blocks install into `components/blocks/`, so they never replace a file your app already has. Import them from `@/components/blocks/<name>`.

```bash
npx shadcn@latest add @cloud-ui/app-shell
```

Blocks come with the primitives they use. They need `lib/ui-router.tsx` from your base preset.

## `app-shell`

Breadcrumb switcher, ⌘K search (Ctrl K outside Mac), horizontal tabs, sub-navigation that becomes a drawer on small screens. Menu items, switcher options and search results are props.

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

## `sidebar-shell`

A left sidebar with grouped sections, icons and counts, an account menu at the bottom, and breadcrumbs above the page. On small screens the sidebar becomes a drawer. `bottomNav` pins items such as Settings above the account menu, and a header button hides the sidebar on desktop. Use it instead of `app-shell` when the app has many sections.

```tsx
<SidebarShell
  brand={<span className="px-1.5 text-sm font-semibold">Ledger</span>}
  nav={[
    { items: [{ label: "Dashboard", href: "/", icon: <HomeIcon /> }] },
    { label: "Sales", items: [{ label: "Customers", href: "/customers", icon: <UsersIcon />, badge: 128 }] },
  ]}
  bottomNav={[{ label: "Settings", href: "/settings", icon: <SettingsIcon /> }]}
  footer={<UserMenu user={user} items={[{ label: "Settings", href: "/settings" }]} onSignOut={signOut} />}
  breadcrumbs={[{ label: "Customers", href: "/customers" }, { label: "Oru Studio" }]}
  actions={<Button variant="primary">New invoice</Button>}
>
  {children}
</SidebarShell>
```

## `user-menu`

The signed-in account. `variant="row"` (default) shows avatar, name and email for the sidebar footer; `variant="avatar"` is the avatar alone for a top bar. `items` are links; `onSignOut` runs your sign-out, for example `() => router.post(logout())` in Laravel.

```tsx
// Sidebar footer
<UserMenu
  user={{ name: user.name, email: user.email, avatar: user.avatar }}
  items={[{ label: "Settings", href: "/settings", icon: <SettingsIcon /> }]}
  onSignOut={signOut}
/>

// Top bar
<UserMenu variant="avatar" user={user} onSignOut={signOut} />
```

## `data-table`

Sort, filters, search and page live in the URL (`?q=&status=&sort=-amount&page=2`). The block draws what you pass in; your server does the query. `sort` and `page` are reserved filter names. Pass other parameters the page needs, such as `{ tab: "invoices" }`, as `query` so links keep them.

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

## `settings-form`

`SettingsForm` shows a dark save bar only while there are changes, `SettingsSection` is one grouped card, `SettingsRow` is a row in it (label and description left, control right), and `useSettingsForm` handles the values.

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

## `login-form`

The screen only. Your app signs the user in through `onSubmit` and passes back `error`. While the returned promise is pending (or `loading` is true) it cannot be submitted again.

```tsx
// Next.js: signIn is yours
<LoginForm error={error} onSubmit={async (values) => setError(await signIn(values))} />

// Inertia: router from "@inertiajs/react", errors from usePage().props
<LoginForm
  error={errors.email}
  onSubmit={(values) => new Promise<void>((done) => router.post("/login", values, { onFinish: () => done() }))}
/>
```

