import { readdirSync, readFileSync } from "node:fs"
import { basename, join } from "node:path"

const names = JSON.parse(readFileSync("registry.json", "utf8"))
  .items.filter((item) => item.type === "registry:ui")
  .map((item) => item.name)

const html = readdirSync(".next/server", { recursive: true })
  .filter((file) => basename(file) === "index.html")
  .map((file) => readFileSync(join(".next/server", file), "utf8"))
  .find((page) => page.includes("data-demo="))

if (!html) {
  console.error("preview: no built page with demos found under .next/server")
  process.exit(1)
}

const empty = names.filter((name) => !new RegExp(`data-demo="${name}"[^>]*>(?!</div>)`).test(html))

if (empty.length) {
  console.error(`preview shows nothing for: ${empty.join(", ")}`)
  process.exit(1)
}
console.log(`preview: ${names.length} components rendered`)
