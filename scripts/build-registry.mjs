import { execFileSync } from "node:child_process"
import { readFileSync, rmSync, writeFileSync } from "node:fs"

const read = (path) => JSON.parse(readFileSync(path, "utf8"))
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL
const url = (process.env.REGISTRY_URL || (host ? `https://${host}` : "http://localhost:3000")).replace(/\/$/, "")

const theme = read("registry/base/theme.json")
const registry = read("registry.json")
registry.items = registry.items.map((item) => (item.type === "registry:base" ? { ...item, ...theme } : item))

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
