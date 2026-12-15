import { execFileSync } from "node:child_process"
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"

const read = (path) => JSON.parse(readFileSync(path, "utf8"))
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL
const url = (process.env.REGISTRY_URL || (host ? `https://${host}` : "http://localhost:3000")).replace(/\/$/, "")

const theme = read("registry/base/theme.json")
const registry = read("registry.json")
registry.items = registry.items.map((item) => (item.type === "registry:base" ? { ...item, ...theme } : item))

// Docs examples ship as registry:example items so the shadcn MCP finds them: `{name}-demo` is the hero, `{name}-demo-{slug}` the rest.
const docs = "app/(docs)/_docs"
const examples = registry.items
  .filter((item) => item.type === "registry:ui" && existsSync(`${docs}/${item.name}/index.ts`))
  .flatMap((item) =>
    [...readFileSync(`${docs}/${item.name}/index.ts`, "utf8").matchAll(/slug: "([^"]+)", title: "([^"]+)"(?:, description: "((?:[^"\\]|\\.)*)")?/g)].map(
      ([, slug, title, description], index) => {
        const path = `${docs}/${item.name}/${slug}.tsx`
        const source = readFileSync(path, "utf8")
        const ui = [...new Set([...source.matchAll(/@\/components\/ui\/([\w-]+)/g)].map(([, name]) => `@cloud-ui/${name}`))]
        return {
          name: index ? `${item.name}-demo-${slug}` : `${item.name}-demo`,
          type: "registry:example",
          title: `${item.title}: ${title}`,
          description: description?.replaceAll('\\"', '"') ?? `${item.title} example: ${title.toLowerCase()}.`,
          ...(source.includes("lucide-react") && { dependencies: ["lucide-react"] }),
          registryDependencies: ui,
          files: [{ path, type: "registry:example" }],
        }
      }
    )
  )
registry.items.push(...examples)

// Sample pages ship whole: `{name}-page` for Next.js (app/examples/{name}) and `{name}-page-inertia` for Laravel (resources/js/pages/examples/{name}).
const pageFiles = (name, seen = new Set()) => {
  if (seen.has(name)) return []
  seen.add(name)
  const source = readFileSync(`registry/pages/${name}.tsx`, "utf8")
  const nested = [...source.matchAll(/@\/components\/pages\/([\w-]+)"/g)].flatMap(([, other]) => pageFiles(other, seen))
  return [{ path: `registry/pages/${name}.tsx`, type: "registry:component", target: `@components/pages/${name}.tsx` }, ...nested]
}
const nextEntry = (name) => readdirSync(`app/examples/${name}`, { recursive: true }).find((path) => path.endsWith("page.tsx"))
const pages = readdirSync("app/examples", { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && existsSync(`registry/pages/${entry.name}.tsx`))
  .flatMap(({ name }) => {
    const files = pageFiles(name)
    const sources = files.map((file) => readFileSync(file.path, "utf8")).join("\n")
    const parts = [...new Set([...sources.matchAll(/@\/components\/(?:ui|blocks)\/([\w-]+)"/g)].map(([, part]) => `@cloud-ui/${part}`))]
    const title = name.replace(/(^|-)(\w)/g, (_, dash, letter) => (dash ? " " : "") + letter.toUpperCase())
    const base = {
      type: "registry:block",
      dependencies: sources.includes("lucide-react") ? ["lucide-react"] : [],
      registryDependencies: parts,
    }
    const entry = nextEntry(name)
    return [
      {
        ...base,
        name: `${name}-page`,
        title: `${title} page (Next.js)`,
        description: `The ${title} sample page at /examples/${name}.`,
        files: [{ path: `app/examples/${name}/${entry}`, type: "registry:page", target: `app/examples/${name}/${entry}` }, ...files],
      },
      {
        ...base,
        name: `${name}-page-inertia`,
        title: `${title} page (Laravel Inertia)`,
        description: `The ${title} sample page as the Inertia page examples/${name}.`,
        files: [{ path: `registry/pages/inertia/${name}.tsx`, type: "registry:page", target: `resources/js/pages/examples/${name}.tsx` }, ...files],
      },
    ]
  })
registry.items.push(...pages)

// Charts ship one by one as `chart-{slug}`, listed in the docs gallery.
const charts = [...readFileSync("app/(docs)/docs/charts/gallery.ts", "utf8").matchAll(/slug: "([^"]+)", category: "[^"]+", title: "([^"]+)", description: "([^"]+)"/g)].map(
  ([, slug, title, description]) => {
    const path = `registry/charts/${slug}.tsx`
    const source = readFileSync(path, "utf8")
    return {
      name: `chart-${slug}`,
      type: "registry:block",
      title: `Chart: ${title}`,
      description,
      dependencies: ["recharts", "lucide-react"].filter((dependency) => source.includes(`"${dependency}"`)),
      registryDependencies: [...new Set([...source.matchAll(/@\/components\/ui\/([\w-]+)"/g)].map(([, part]) => `@cloud-ui/${part}`))],
      categories: ["charts"],
      files: [{ path, type: "registry:component", target: `@components/charts/${slug}.tsx` }],
    }
  }
)
registry.items.push(...charts)

writeFileSync(".registry.build.json", JSON.stringify(registry, null, 2).replaceAll("__REGISTRY_URL__", url))
rmSync("public/r", { recursive: true, force: true })
execFileSync("shadcn", ["build", ".registry.build.json", "--output", "public/r"], { stdio: "inherit" })

const toCss = (rules) =>
  Object.entries(rules)
    .map(([key, value]) => {
      if (typeof value === "string") return `${key}: ${value};`
      return Object.keys(value).length ? `${key} {\n${toCss(value)}\n}` : `${key};`
    })
    .join("\n")
const vars = (set) => Object.fromEntries(Object.entries(set).map(([name, value]) => [`--${name}`, value]))

const { cssVars, css } = theme
const imports = Object.fromEntries(Object.entries(css).filter(([key]) => key.startsWith("@import")))
const rules = Object.fromEntries(Object.entries(css).filter(([key]) => !key.startsWith("@import")))
const colors = Object.fromEntries(
  Object.keys(cssVars.light)
    .filter((name) => name !== "radius")
    .map((name) => [`color-${name}`, `var(--${name})`])
)

writeFileSync(
  "app/tokens.generated.css",
  toCss({
    ...imports,
    ":root": vars(cssVars.light),
    ".dark": vars(cssVars.dark),
    "@theme inline": vars({ ...cssVars.theme, ...colors }),
  }) +
    "\n" +
    toCss(rules) +
    "\n"
)
