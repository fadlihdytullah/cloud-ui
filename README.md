<div align="center">

<img src="app/icon.svg" width="56" height="56" alt="">

# Cloud UI

**A quiet, compact component registry for dashboards and admin apps.**<br>
Base UI · shadcn CLI · Tailwind v4 · React 19 · Next.js and Laravel Inertia

[![License: MIT](https://img.shields.io/badge/license-MIT-black)](LICENSE)
[![shadcn registry](https://img.shields.io/badge/shadcn-registry-black)](https://ui.shadcn.com/docs/registry)
[![Base UI](https://img.shields.io/badge/Base_UI-1.9-black)](https://base-ui.com)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind-v4-black)](https://tailwindcss.com)

[Docs](https://cloud-ui-kit.vercel.app) · [Installation](https://cloud-ui-kit.vercel.app/docs/installation) · [Blocks](docs/blocks.md) · [llms.txt](https://cloud-ui-kit.vercel.app/llms.txt)

</div>

---

## Why

- **You own the code.** The shadcn CLI copies each component into your app. No npm package to keep up with.
- **One design language.** 42 components and 8 page blocks, neutral surfaces, one cobalt accent, light and dark.
- **Two frameworks, one file apart.** Only `lib/ui-router.tsx` differs between Next.js and Laravel Inertia.
- **Made for AI agents.** An `AGENTS.md` rulebook ships with the preset, every component has examples the shadcn MCP server can pull, and the docs serve `llms.txt`.

## Quick start

```bash
# Next.js
npx shadcn@latest init https://cloud-ui-kit.vercel.app/r/base-next.json

# Laravel with the React starter kit
npx shadcn@latest init https://cloud-ui-kit.vercel.app/r/base-inertia.json --force --no-reinstall
```

Then add what you need:

```bash
npx shadcn@latest add @cloud-ui/button @cloud-ui/sidebar-shell
```

> [!IMPORTANT]
> Commit your app first. The preset replaces `AGENTS.md`. On the Laravel starter kit, remove `/AGENTS.md` from `.gitignore` and follow "adapt once" at the end of the new `AGENTS.md`. The [installation guide](https://cloud-ui-kit.vercel.app/docs/installation) covers dark mode, existing apps and switching frameworks.

## What's inside

| Group | Items |
| --- | --- |
| Actions | `button` `button-group` `toggle-group` `dropdown-menu` |
| Forms | `form` `field` `input` `password-input` `textarea` `file-upload` `input-group` `select` `combobox` `checkbox` `radio-group` `switch` `calendar` `date-picker` |
| Overlays | `dialog` `alert-dialog` `sheet` `popover` `tooltip` `command` |
| Feedback | `alert` `toast` `empty` `skeleton` `spinner` `badge` |
| Data | `table` `description-list` `card` `item` `avatar` `tabs` `separator` `breadcrumb` `pagination` `chart` `sparkline` `meter` `tracker` `bar-list` |
| Blocks | `app-shell` `sidebar-shell` `user-menu` `data-table` `page-header` `form-page` `settings-form` `login-form` ([usage](docs/blocks.md)) |
| Charts | 13 ready-made charts: `chart-usage-forecast` `chart-bar-highlight` … ([gallery](https://cloud-ui-kit.vercel.app/docs/charts)) |
| Sample pages | `sign-in-page` `sign-up-page` `dashboard-page` `projects-page` `customers-page` `settings-page`, add `-inertia` for Laravel |

A file you changed is never replaced without asking. Review updates with `npx shadcn@latest add @cloud-ui/<name> --diff`.

## Use it with an AI agent

```bash
npx shadcn@latest mcp init --client claude   # or cursor, vscode, codex, opencode
```

Ask "which components does @cloud-ui have?" to check it works. Agents pull examples such as `@cloud-ui/dialog-demo`, and read the rules in `AGENTS.md` (for Claude Code, add a `CLAUDE.md` with the line `@AGENTS.md`). Agents without MCP can read [`/llms-full.txt`](https://cloud-ui-kit.vercel.app/llms-full.txt).

## Inspiration

The look is inspired by [OpenCode](https://opencode.ai) and [Laravel Cloud](https://cloud.laravel.com): dense, calm interfaces where the content leads and the chrome stays out of the way. Cloud UI is an independent project, not affiliated with either.

Built on [Base UI](https://base-ui.com), the [shadcn CLI](https://ui.shadcn.com), [Tailwind CSS](https://tailwindcss.com), [Lucide](https://lucide.dev) and [Inter](https://rsms.me/inter/).

## Contributing

```bash
pnpm install
pnpm dev      # registry + docs on http://localhost:3000
pnpm check    # everything CI and Vercel run
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for the rules, deploys and rollback.

## License

[MIT](LICENSE). Code you copy into your app is yours to change.
