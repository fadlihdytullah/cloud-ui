import { readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"

const renderedPerRequest = ["data-table"]
const { items } = JSON.parse(readFileSync("registry.json", "utf8"))
const expected = [
  ...items.filter((item) => item.type === "registry:ui").map((item) => `data-demo="${item.name}"`),
  ...items
    .filter((item) => item.type === "registry:block" && !renderedPerRequest.includes(item.name))
    .map((item) => `data-block="${item.name}"`),
]

const pages = readdirSync(".next/server", { recursive: true })
  .filter((file) => file.endsWith(".html"))
  .map((file) => readFileSync(join(".next/server", file), "utf8"))

const empty = expected.filter((marker) => !pages.some((page) => new RegExp(`${marker}[^>]*>(?!</div>)`).test(page)))

if (empty.length) {
  console.error(`preview shows nothing for: ${empty.join(", ")}`)
  process.exit(1)
}
console.log(`preview: ${expected.length} components and blocks rendered`)
