# UI rules (Cloud UI)

This app takes its UI from the Cloud UI registry (`@cloud-ui`, see `components.json`), built on Base UI and Tailwind v4.

## Before writing UI

1. Check the registry before writing any component. With the `shadcn` MCP server: `list_items_in_registries` or `search_items_in_registries` for `@cloud-ui`, then `view_items_in_registries` to read an item's code and props. Without it: `npx shadcn@latest search @cloud-ui`.
2. Add what you need, always with the namespace: `npx shadcn@latest add @cloud-ui/<name>`. A bare name such as `add button` installs the official shadcn component over this one.
3. Never rebuild a component the registry has: no hand-made button, input, select, switch, table, dialog, menu, tabs, toast or tooltip, and no hand-made app frame, data table, settings form or login form.
4. Something the registry lacks (label, checkbox, textarea): use the native element with semantic tokens. Do not add it from `@shadcn`.
5. A file under `components/ui` may have local changes. Run `npx shadcn@latest add @cloud-ui/<name> --diff` first and never pass `--overwrite` without asking.

## Colour and type

- Semantic tokens only: `bg-background`, `bg-card`, `text-foreground`, `text-muted-foreground`, `bg-primary text-primary-foreground`, `border-border`, `ring-ring`.
- No hex, `rgb()` or palette classes such as `bg-blue-500` or `text-zinc-400`.
- Dark mode is the `dark` class on `<html>`. Tokens switch on their own, so do not write `dark:` colour overrides.
- The font is Inter, already set as `font-sans`.

## Composition: Base UI `render`, never `asChild`

```tsx
<DialogTrigger render={<Button variant="outline" />}>Edit profile</DialogTrigger>
<DropdownMenuTrigger render={<Button variant="ghost" size="icon" aria-label="Row actions" />}>
  <MoreHorizontalIcon />
</DropdownMenuTrigger>
```

`asChild` is the Radix API. It does not exist here.

## Page blocks

Blocks live in `components/blocks/`; import them from `@/components/blocks/<name>`.

Use a block before composing a page by hand: `npx shadcn@latest add @cloud-ui/<name>`.

- `app-shell`: the app frame. Pass `breadcrumbs`, `tabs`, `subNav` and `searchItems` from the app; never write menu items into the block file.
- `data-table`: pass the current `page`, `sort` and `filters` from the URL and let the server query. Do not sort or filter rows in the browser. In Next.js declare `columns` in a client component.
- `settings-form`: one `SettingsForm` per save action. Do not add your own Save button; the save bar is the only one. The `useSettingsForm` save function must return a promise that rejects on failure. In Inertia, skip the hook and pass `useForm` state: `dirty={form.isDirty}`, `saving={form.processing}`, `error={Object.values(form.errors)[0]}`.
- `login-form`: put auth in the app's `onSubmit`, never in the block. Return the request's promise from `onSubmit` so the button stays disabled until it ends.

## Component notes

- Toast: mount `<Toaster />` once in the root layout, then call `toast.add({ title, description, type: "success" })`.
- `DropdownMenuLabel` and `SelectLabel` must sit inside their `Group`.
- An icon-only button needs an `aria-label`. A tooltip is visual only and does not replace it.
- Give `Select` an `items` list (`{ value, label }[]`), or the trigger shows the raw value.
- `Button` defaults to `type="button"`. Pass `type="submit"` in a form.

## Navigation goes only through `ui-router`

```tsx
import { AppLink, useActivePath } from "@/lib/ui-router"
import { buttonVariants } from "@/components/ui/button"

const path = useActivePath()

<AppLink href="/orders" aria-current={path === "/orders" ? "page" : undefined}>Orders</AppLink>
<AppLink href="/orders/new" className={buttonVariants()}>Create order</AppLink>
```

- `useActivePath()` is a hook. In Next.js the file that calls it needs `"use client"`.
- Navigate from code with `useNavigate()`: `navigate("/orders?page=2", { preserveScroll: true })`.
- Do not import `next/link`, `next/navigation` or the Inertia `Link` in UI components.
- `href` is a string. With Laravel Wayfinder pass `edit().url`.
- Extra props pass through to the framework link (`preserveScroll`, `method` in Inertia; `prefetch`, `replace` in Next.js).
- A link that looks like a button is an `AppLink` with `buttonVariants()`, not a `Button`.
