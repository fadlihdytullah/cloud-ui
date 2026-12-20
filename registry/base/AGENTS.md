# UI rules (Cloud UI)

This app takes its UI from the Cloud UI registry (`@cloud-ui`, see `components.json`), built on Base UI and Tailwind v4.

## Before writing UI

1. Check the registry before writing any component. With the `shadcn` MCP server: `list_items_in_registries` or `search_items_in_registries` for `@cloud-ui`, then `view_items_in_registries` to read an item's code and props. Without it: `npx shadcn@latest search @cloud-ui`.
   Every component has a working example: `get_item_examples_from_registries` for `<name>-demo` (or `npx shadcn@latest view @cloud-ui/<name>-demo`), and more as `<name>-demo-<case>`. Copy its composition instead of guessing.
2. Add what you need, always with the namespace: `npx shadcn@latest add @cloud-ui/<name>`. A bare name such as `add button` installs the official shadcn component over this one.
3. Never rebuild a component the registry has: no hand-made button, input, password field or strength meter, textarea, file upload or dropzone, form, field label or error, checkbox, radio, select, card, badge, item row, combobox, command palette, switch, toggle group, button group, input group (an icon, a unit such as "Rp" or a button inside a field), calendar and date picker, breadcrumb, pagination, separator, spinner, table, dialog, alert dialog, sheet, popover, menu, tabs, toast, tooltip, alert, empty state, avatar, skeleton, description list, chart, sparkline, usage meter, status strip or ranked bar list, and no hand-made app frame, sidebar, account menu, data table, page header, form page, settings form or login form.
4. Something the registry lacks: use the native element with semantic tokens. Do not add it from `@shadcn`. Only hidden inputs stay native; files use `FileUpload` or `Input type="file"`.
5. A file under `components/ui` may have local changes. Run `npx shadcn@latest add @cloud-ui/<name> --diff` first and never pass `--overwrite` without asking.

## Colour and type

- Semantic tokens only: `bg-background`, `bg-card`, `text-foreground`, `text-muted-foreground`, `bg-primary text-primary-foreground`, `text-link`, `border-border`, `ring-ring`.
- Surfaces step up: `bg-frame` (outer shell) → `bg-background` (page) → `bg-card` (cards, the frame of a framed card) → `bg-inset` (the raised panel inside a framed card); `bg-popover` is for menus, popovers and toasts. Hover a row with `bg-hover`, mark the selected item with `bg-pressed`.
- Colour is rare: cobalt `primary` for focus, selection and switches (the main action is the solid `primary` button, not a coloured one); `success`, `warning`, `destructive` for status only.
- No hex, `rgb()` or palette classes such as `bg-blue-500` or `text-zinc-400`.
- Dark mode is the `dark` class on `<html>`. Tokens switch on their own, so do not write `dark:` colour overrides.
- The font is Inter, already set as `font-sans`. Pick the type role, not a size:
  - page title (the h1, once per page) `text-xl font-semibold tracking-tight`; stat `text-2xl font-semibold tracking-tight tabular-nums`;
  - section heading, dialog and sheet title `text-md font-semibold`; card title `text-sm font-semibold`;
  - label `text-sm font-medium`; body `text-sm`; caption `text-xs text-muted-foreground`.
  - Numbers use `tabular-nums` and align right. No `font-bold`, `text-base` or `text-lg`, no ALL CAPS or Title Case; sentence case everywhere.
- Radius: controls and items `rounded-md` (`rounded-sm` for small buttons, checkboxes and items inside a popup); surfaces and popups `rounded-lg`; dialogs and frames `rounded-xl`.
- Focus: fields swap to a `border-ring` with `ring-1`; standalone controls use `outline-2 outline-offset-2 outline-ring`; items inside a list or group use `-outline-offset-2`.
- Motion is built in: 150ms with the `ease-out` curve, popups scale from 0.97 at their trigger, sheets use `ease-drawer`. Do not add `transition-all`, `ease-in` or durations over 300ms. Reduced motion is handled by the base theme.

## Composition: Base UI `render`, never `asChild`

```tsx
<DialogTrigger render={<Button variant="outline" />}>Edit profile</DialogTrigger>
<DropdownMenuTrigger render={<Button variant="ghost" size="icon" aria-label="Row actions" />}>
  <MoreHorizontalIcon />
</DropdownMenuTrigger>
```

`asChild` is the Radix API. It does not exist on Cloud UI components. The only exception is a component Cloud UI does not ship that a starter kit left behind (`SidebarMenuButton`, `CollapsibleTrigger`): those are still Radix. A shadcn `BreadcrumbLink` left by a starter kit is replaced with Cloud UI `Breadcrumb items`.

## Page blocks

Blocks live in `components/blocks/`; import them from `@/components/blocks/<name>`.

Use a block before composing a page by hand: `npx shadcn@latest add @cloud-ui/<name>`.

- `app-shell`: the app frame with top tabs, for apps with a few areas. Pass `breadcrumbs`, `tabs`, `subNav` and `searchItems` from the app; never write menu items into the block file.
- `sidebar-shell`: the app frame with a left sidebar, for apps with many sections (CRM, admin). Pass `nav` as sections of `{ label, href, icon, badge }`, `bottomNav` for items pinned above the footer (Settings, Help), plus `brand`, `footer` (the `user-menu` block), `breadcrumbs` and `actions`. The header has a button that hides the sidebar on desktop. Use one shell per app, not both.
- `user-menu`: the signed-in account menu. Put it in `sidebar-shell`'s `footer` (default `row`) or `app-shell`'s `actions` (`variant="avatar"`). Pass `user`, link `items` and `onSignOut`; sign-out is a POST in the app (Laravel `router.post(logout())`), never a link.
- `data-table`: pass the current `page`, `sort` and `filters` from the URL and let the server query. Do not sort or filter rows in the browser. In Next.js declare `columns` in a client component. For row selection pass `bulkActions={(selected, clear) => ...}`; do not add your own checkbox column.
- `page-header`: the top of every page: `PageHeader` with `PageHeaderHeading` (`Breadcrumb`, `PageHeaderTitle`, `PageHeaderDescription`) and `PageHeaderActions`. One `variant="primary"` button there, never in the shell's top bar. `sticky` for long pages. List pages: header, one toolbar row (`InputGroup` search, filters), the table (`Table variant="framed"`) or list, then the "1–10 of 240" count left of `Pagination`.
- `form-page`: a long form: `FormPage` with one `FormSection` per topic (title, description, `Field` rows) and `FormActions` last, so Submit stays pinned. It validates like `Form`: put a `FieldError match="valueMissing"` (or `typeMismatch`, `patternMismatch`) in each constrained `Field`; no browser bubbles. Money is `InputGroup` with an `InputGroupAddon` ("Rp"), periods are `DateRangePicker`. For settings that save in place use `settings-form` instead.
- Layout: pages with a wide table (about six columns or more) pass `width="wide"` to `app-shell` or `sidebar-shell`; forms and settings keep the default. Dense back-office apps can set `data-density="comfortable"` on `<html>` to grow controls from 28px to 36px.
- `settings-form`: one `SettingsForm` per save action. Put fields in `SettingsSection` (one grouped card) as `SettingsRow` (label and description left, control right). A page with one section leaves out its `title`. Do not add your own Save button; the save bar is the only one. Required fields get `SettingsRow error="…"`. The `useSettingsForm` save function must return a promise that rejects on failure. In Inertia, skip the hook and pass `useForm` state: `dirty={form.isDirty}`, `saving={form.processing}`, `error={Object.values(form.errors)[0]}`.
- `login-form`: put auth in the app's `onSubmit`, never in the block. Return the request's promise from `onSubmit` so the button stays disabled until it ends.

## Sample pages

Whole pages to start from: `@cloud-ui/<name>-page` (Next.js, `app/examples/<name>`) or `@cloud-ui/<name>-page-inertia` (Laravel, `resources/js/pages/examples/<name>.tsx`), for `sign-in`, `sign-up`, `dashboard`, `projects`, `customers` and `settings`. The page body lands in `components/pages/`. Its data is sample data: replace it with the app's own before shipping, and replace `AppLogo` with the app's logo. In Laravel, add the route (`Route::inertia('/examples/<name>', 'examples/<name>')`) and return no starter layout for page names that start with `examples/` in `app.tsx`.

## Component notes

- Charts: write the chart in a `"use client"` component (Recharts runs in the browser) and wrap one Recharts chart in `ChartContainer` with a `ChartConfig` (`{ key: { label } }`), and colour every mark with `var(--color-<key>)`; never hex or palette classes. Put it in a `Card` with a title and the period. Lines and area edges 2px, area fill `fillOpacity={0.1}`, bars `maxBarSize={24}` with `radius={[4, 4, 0, 0]}`, horizontal grid only, no axis or tick lines. Tooltip `<ChartTooltip content={<ChartTooltipContent />} />`; legend `<ChartLegend content={<ChartLegendContent />} />` only for two or more series. At most five series, never two y-axes. A single number is a stat with `Sparkline` (with an `aria-label` describing the trend), not a chart. A quota with a limit is `Meter` (`valueText` with the unit: "62 GB of 100 GB"). A strip of recent requests, checks or days is `Tracker`; ranked values (spend by project, top regions) are `BarList`.
- Chart colour: neutral first. `ChartContainer` makes the first config key cobalt and the rest grey, so put the series that matters first. Bars that are context use `var(--chart-muted)`; the one that matters (the peak, the current period) uses `var(--chart-1)` through a `Cell`. A forecast or estimate gets `dashed: true` in the config. Use chart-2 to chart-5 only when several categories need telling apart. Status colours (warning, destructive) only report state, such as a forecast over the limit. Put the headline number in the card title ("Monthly 86% used") and what it means in the description. Start from a ready chart before composing one: `npx shadcn@latest add @cloud-ui/chart-<slug>` (usage-forecast, usage-meters, usage-tracker, usage-bar-list, area-default, area-stacked, bar-highlight, bar-horizontal, bar-multiple, bar-stacked, line-default, line-reference, donut-total); they land in `components/charts/`.
- Button variants:
  - `primary`: the solid button for the one main action on a screen (Save, Create account, Sign in).
  - `default`: the quiet tonal button for everything else.
  - `outline`: a raised surface for actions that sit side by side as equals, such as sign-in providers, pagination and toolbars.
  - `ghost`: Cancel, toolbars and icon buttons.
  - `destructive`: only the confirm button of a destructive dialog. Inside menus and rows, use a ghost button with destructive text.
  - `link`: inline text actions.
  - There is no coloured button. Cobalt is kept for focus, switches and selection.
- Toast: mount `<Toaster />` once in the root layout, then call `toast.add({ title, description, type: "success" })`.
- Form fields: wrap a control in `Field` with `FieldLabel`, `FieldDescription` and `FieldError`. The label, description and `aria-invalid` wire up on their own. Set `invalid` on `Field` and `match` on `FieldError`; do not add `id`/`htmlFor` by hand.
- Forms: use `Form`, never a raw `<form>` or `@base-ui/react/form`. It turns off browser bubbles, shows each `FieldError` inline and focuses the first invalid control; `onSubmit` and `onFormSubmit` run only when valid. Give each `Field` a `name`: `onFormSubmit` gets the values by name and `errors={{ email: "…" }}` shows server errors under that field. It stacks fields with `gap-4`; pass `className` to change the layout.
- Destructive confirmations use `AlertDialog`, not `Dialog`. Its confirm button is `AlertDialogClose render={<Button variant="destructive" />}` with a verb ("Delete note"), never "OK".
- Search or command palette (⌘K): `CommandDialog` with `CommandTrigger` and `CommandContent title="…" items={…}` holding `CommandInput` (give it an `aria-label`), `CommandEmpty` and `CommandList`; group with `CommandGroup heading items`. Pass every item and let it filter. An item runs from `onClick` (click or Enter), or is a link with `render={<AppLink href />}`; the palette closes after it. It opens without animation; do not add one. `app-shell` already has one: pass `searchItems`.
- Pick one: `Select` for a short fixed list, `Combobox` when the user types to search, `RadioGroup` for 2 to 5 options that should all be visible, `ToggleGroup` for a view or period switch.
- `Alert` sits in the page for a lasting state (overdue, read-only). A toast is for the result of an action. `Empty` replaces a list or table with no rows and offers the next step.
- Show `Skeleton` only while data loads, in the shape of the content. Wrap the group in `role="status"` with an `aria-label`.
- Every password field uses `PasswordInput`, which has a Show/Hide toggle. A new-password field adds `PasswordRules`, and can add `PasswordMeter`. The server enforces the same rules; pass custom `rules` to both if yours differ. Use `autoComplete="current-password"` to sign in and `"new-password"` to sign up or reset.
- `Table variant="framed"` for a table that stands on its own in a page: header on the frame, rows on an inset panel. Inside a card or a data table use the default variant.
- `Breadcrumb items` stays on one line: parents truncate before the current page. Where paths get deep (folders, categories) pass `maxItems`; the middle folds into a "Show hidden pages" menu. Do not override its wrapping. A trail you lay out yourself (a workspace switcher bar) puts `BreadcrumbSeparator` between items, never a "/" or "›" glyph.
- A divider with a caption ("or with email" between providers and the form) is `<Separator>or with email</Separator>`, never two separators around a text.
- `DescriptionList` with `DescriptionItem` for read-only record details; `SettingsRow` is for editable settings.
- A titled list of rows (usage, resources, members) is `Card variant="framed"`: `CardHeader` with `CardTitle`, `CardDescription` and `CardAction` on the frame, and `CardContent` as the inset that holds `Item` rows (`ItemContent`, `ItemTitle`, `ItemDescription`, `ItemActions`) or an `Empty` with `className="border-0"`. A plain `Card` is for one standalone block of content.
- `DropdownMenuLabel` and `SelectLabel` must sit inside their `Group` (`DropdownMenuGroup` or `DropdownMenuRadioGroup`).
- Menus: `DropdownMenuCheckboxItem` for toggles, `DropdownMenuRadioGroup` with `DropdownMenuRadioItem` for one choice that changes a view (sort, density), `DropdownMenuSub` with `DropdownMenuSubTrigger` and `DropdownMenuSubContent` for one level of nesting (never deeper). `DropdownMenuShortcut` is a text hint at the end of an item; only show keys the app binds.
- An icon, unit or button inside a field is `InputGroup` with `InputGroupAddon` and `InputGroupInput`, never an absolute icon over a padded `Input`. Put invalid and disabled on the `Field`.
- Icons come from `lucide-react`: `size-4` beside text, `size-3.5` in dense rows, in the text colour. The base theme draws them at a 1.75 stroke, so do not pass `strokeWidth`.
- An icon-only button needs an `aria-label`. A tooltip is visual only and does not replace it. Mount `<TooltipProvider>` once near the root so a second tooltip opens at once.
- Give `Select` an `items` list (`{ value, label }[]`), or the trigger shows the raw value.
- `DatePicker` and `DateRangePicker` are form fields: put them in `Field` with a `FieldLabel` (no `aria-label` then), pass `name` to submit `YYYY-MM-DD` (`name[from]` and `name[to]` for a range; with `Form` `onFormSubmit`, name the `Field` instead and it reports `YYYY-MM-DD` or `from/to`), and `className="w-full"` to match the other fields. Use `Calendar` only when the month stays on screen; disable days that can't be picked with `disabled` instead of rejecting them after.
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

## Laravel React starter kit: adapt once

Only for an app made from the Laravel React starter kit that still has its own Radix components. In any other app, or once it is done, delete this section. Cloud UI components win: there is one button in the app, not two.

1. Commit, so the change can be reviewed.
2. Delete the `/AGENTS.md`, `/CLAUDE.md` and `/.mcp.json` lines from `.gitignore`.
3. Replace the starter's components. This is the one time `--overwrite` is expected:

```bash
npx shadcn@latest add @cloud-ui/button @cloud-ui/input @cloud-ui/card @cloud-ui/badge @cloud-ui/select @cloud-ui/dialog @cloud-ui/sheet @cloud-ui/dropdown-menu @cloud-ui/tooltip --overwrite
```

4. Run `npm run types:check` (or `pnpm`) and fix every error:
   - `DialogTrigger`, `DialogClose`, `DropdownMenuTrigger`, `DropdownMenuItem`, `SheetTrigger`, `TooltipTrigger` (also in `components/ui/sidebar`): `<X asChild><Y a="1">text</Y></X>` becomes `<X render={<Y a="1" />}>text</X>`.
   - The Log out item wraps `<Link as="button">`: use `<DropdownMenuItem nativeButton render={<Link … />}>`.
   - `<Button asChild><Link …>` becomes `<Link className={buttonVariants({ variant, size, className })} …>`.
   - `<Button asChild><button type="submit">` becomes `<Button type="submit">`.
   - `<TooltipProvider delayDuration={0}>` becomes `<TooltipProvider delay={0}>`.
   - Keep `asChild` on starter components Cloud UI does not ship (`SidebarMenuButton`, `CollapsibleTrigger`): they are still Radix. Replace a shadcn `BreadcrumbLink` from a starter kit with `Breadcrumb items`.
5. Fix what no check reports:
   - `onSelect` on a menu item type-checks but never fires: rename it to `onClick`.
   - Do not keep the starter's Radix `sheet`: on phones it blocks the user menu inside it. Step 3 replaces it.
   - Add `type="submit"` to every `<Button>` that submits a form, or clicking it does nothing. Open every file with `<Form` or `<form` and look at each `<Button` without a `type`. In the starter: `pages/settings/profile`, `pages/settings/security`, `pages/auth/confirm-password`, `pages/auth/forgot-password`, `pages/auth/verify-email`.
   - Wrap `DropdownMenuLabel` in `DropdownMenuGroup` (`components/user-menu-content`), or the user menu crashes when opened.
   - In `components/nav-user` and `components/ui/sidebar`: `data-[state=open]:` becomes `data-popup-open:` on menu triggers. In `nav-user` also `--radix-dropdown-menu-trigger-width` becomes `--anchor-width`.
6. Run `check:fix` once: the registry writes files in a different code style.
7. Check: `types:check`, `check` and `build` pass, then click login, the user menu (also at phone width, from the sidebar), profile save, password save and delete account.

The starter wraps every page in its sidebar layout. A page that uses the `app-shell` or `login-form` block opts out in `app.tsx`, next to `case name === 'welcome'`, where the layout is `null`.
