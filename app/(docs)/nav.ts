import registry from "@/registry.json"

export type NavLink = { title: string; href: string; icon: string; description?: string }
export type NavGroup = { label: string; items: NavLink[] }
export type Example = NavLink & { src: string }

// Same order as scripts/build-registry.mjs, so the docs show the address the manifests were built for.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL
export const registryUrl = (process.env.REGISTRY_URL || (host ? `https://${host}` : "http://localhost:3000")).replace(/\/$/, "")

export const components = registry.items
  .filter((item) => item.type === "registry:ui")
  .sort((a, b) => a.title.localeCompare(b.title))
// Essentials first: the app frame, how people get in, then the screens most apps need.
const blockOrder = ["app-shell", "sidebar-shell", "login-form", "data-table", "settings-form", "user-menu"]
export const blocks = registry.items
  .filter((item) => item.type === "registry:block")
  .sort((a, b) => (blockOrder.indexOf(a.name) + 1 || 99) - (blockOrder.indexOf(b.name) + 1 || 99))

export const examples: Example[] = ([
  { title: "Sign in", href: "/examples/sign-in", icon: "key", description: "The login block on a full page." },
  { title: "Sign up", href: "/examples/sign-up", icon: "user-plus", description: "Sign-in providers, a new password with its rules and strength meter." },
  { title: "Overview", href: "/examples/dashboard", icon: "gauge", description: "Stats, a usage meter, recent deploys and activity." },
  { title: "Projects", href: "/examples/projects", icon: "projects", description: "Search, status tabs, rows with hover actions, a create dialog." },
  { title: "Customers", href: "/examples/customers", icon: "crm", description: "Sidebar shell, a customer record, notes, filters and confirmations." },
  { title: "Settings", href: "/examples/settings", icon: "settings", description: "Grouped cards, inline pickers, a save bar and a danger zone." },
] as NavLink[]).map((item) => ({ ...item, src: item.href, href: `/docs${item.href}` }))

export const nav: NavGroup[] = [
  {
    label: "Get started",
    items: [
      { title: "Introduction", href: "/", icon: "book" },
      { title: "Installation", href: "/docs/installation", icon: "download" },
      { title: "Foundations", href: "/docs/foundations", icon: "palette" },
      { title: "Typography", href: "/docs/typography", icon: "type" },
      { title: "Brand", href: "/docs/brand", icon: "brand" },
    ],
  },
  {
    label: "Components",
    items: components.map((item) => ({ title: item.title, href: `/docs/${item.name}`, icon: item.name, description: item.description })),
  },
  {
    label: "Blocks",
    items: [
      ...blocks.map((item) => ({ title: item.title, href: `/docs/blocks/${item.name}`, icon: item.name, description: item.description })),
      { title: "Charts", href: "/docs/charts", icon: "chart", description: "Usage, area, bar, line and donut charts." },
    ],
  },
  { label: "Sample pages", items: examples },
]

export const pages = nav.flatMap((group) => group.items)
