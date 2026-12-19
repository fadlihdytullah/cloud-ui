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

Pass `bulkActions` to add a checkbox column with select-all. While rows are selected, a bar shows the count, your actions and Clear; the function gets the selected rows of the current page and a `clear` callback.

```tsx
<DataTable
  {...props}
  bulkActions={(selected, clear) => (
    <Button variant="outline" onClick={() => remind(selected.map((row) => row.id)).then(clear)}>Send reminder</Button>
  )}
/>
```

The search box and filters only show when you pass `searchPlaceholder` and `filterOptions`; the search value is the `q` filter. On the server, accept only the columns you list for `sort` and clamp `page`: both come from the address bar.

In Next.js, `columns` holds functions, so declare them in a client component and pass it the rows from the server page. Reading `searchParams` there needs a `<Suspense>` boundary when `cacheComponents` is on.

`data-table` needs `useNavigate`. An app set up before it existed updates the adapter once:

```bash
npx shadcn@latest add @cloud-ui/ui-router-next --overwrite   # or ui-router-inertia
```

## `page-header`

The top of a page: breadcrumb, title, description and actions. Compose the parts; pass `sticky` for long pages. Keep one `variant="primary"` button in the actions. With a breadcrumb the actions line up with the title. A sticky header sits under a shell's own sticky bar through `--page-header-top` (`sidebar-shell` sets it on small screens).

```tsx
<PageHeader>
  <PageHeaderHeading>
    <Breadcrumb items={[{ label: "Catalog", href: "/catalog" }, { label: "Products" }]} />
    <PageHeaderTitle>Products</PageHeaderTitle>
    <PageHeaderDescription>Everything you sell, with its price and stock.</PageHeaderDescription>
  </PageHeaderHeading>
  <PageHeaderActions>
    <Button variant="primary">Create product</Button>
  </PageHeaderActions>
</PageHeader>
```

## `form-page`

A long create or edit form in a 672px column. One `FormSection` per topic, and `FormActions` last: it sticks to the bottom so Submit never scrolls away. For settings that save in place, use `settings-form`.

`FormPage` is a `Form` (`@cloud-ui/form`): the browser's bubbles are off, a failed submit focuses the first invalid control, and `onSubmit` runs only when every field passes. Give each constrained field a `FieldError` with `match` (`valueMissing`, `typeMismatch`, `patternMismatch`) and your own words.

```tsx
<FormPage onSubmit={save}>
  <FormSection title="Details" description="Shown to customers.">
    <Field>
      <FieldLabel>Coupon name</FieldLabel>
      <Input name="name" required />
      <FieldError match="valueMissing">Enter a coupon name.</FieldError>
    </Field>
  </FormSection>
  <FormSection title="Discount">
    <Field>
      <FieldLabel>Max. discount</FieldLabel>
      <InputGroup><InputGroupAddon>Rp</InputGroupAddon><InputGroupInput inputMode="numeric" /></InputGroup>
    </Field>
    <DateRangePicker aria-label="Period" value={period} onValueChange={setPeriod} />
  </FormSection>
  <FormActions>
    <Button type="button">Cancel</Button>
    <Button type="submit" variant="primary">Create coupon</Button>
  </FormActions>
</FormPage>
```

## Layout width and density

Pages with a wide table pass `width="wide"` to `app-shell` or `sidebar-shell` (content up to 80rem instead of 64rem). Forms and settings keep the default. Set `data-density="comfortable"` on `<html>` to grow buttons and fields from 28px to 36px; touch screens stay at 40px.

## `settings-form`

`SettingsForm` shows a dark save bar only while there are changes, `SettingsSection` is one grouped card, `SettingsRow` is a row in it (label and description left, control right), and `useSettingsForm` handles the values.

```tsx
const form = useSettingsForm(workspace, async (values) => {
  const response = await fetch("/api/workspace", { method: "PUT", body: JSON.stringify(values) })
  if (!response.ok) throw new Error("The workspace could not be saved.")
})

<SettingsForm dirty={form.dirty} saving={form.saving} error={form.error} onSave={form.save} onCancel={form.cancel}>
  <SettingsSection title="Workspace">
    <SettingsRow label="Name" error="Enter a workspace name."><Input required … /></SettingsRow>
  </SettingsSection>
</SettingsForm>
```

Required and other constrained controls are checked on save, and `SettingsRow` shows its `error` under the label (the browser's message when you leave it out). The save function must return a promise that rejects when saving fails. The message of a thrown `Error` is shown to the user, so write it for them. An error thrown inside a Next.js server action shows a general message instead; to show your own, return it from the action and throw it in the client. The first values are kept as the baseline; give the component a `key={record.id}` when it edits another record. With Inertia, do not call `router.put` inside the hook: it returns no promise. Pass `useForm` state instead:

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

The screen only. Your app signs the user in through `onSubmit` and passes back `error`. While the returned promise is pending (or `loading` is true) it cannot be submitted again and the button shows a spinner. Empty or malformed fields get an inline message instead of the browser bubble, and after an error focus returns to the email field.

```tsx
// Next.js: signIn is yours
<LoginForm error={error} onSubmit={async (values) => setError(await signIn(values))} />

// Inertia: router from "@inertiajs/react", errors from usePage().props
<LoginForm
  error={errors.email}
  onSubmit={(values) => new Promise<void>((done) => router.post("/login", values, { onFinish: () => done() }))}
/>
```

