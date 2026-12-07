import { readFileSync } from "node:fs"

const html = readFileSync(".next/server/app/index.html", "utf8")
const names = JSON.parse(readFileSync("registry.json", "utf8"))
  .items.filter((item) => item.type === "registry:ui")
  .map((item) => item.name)

const empty = names.filter((name) => !new RegExp(`data-demo="${name}"[^>]*>(?!</div>)`).test(html))

if (empty.length) {
  console.error(`preview shows nothing for: ${empty.join(", ")}`)
  process.exit(1)
}
console.log(`preview: ${names.length} components rendered`)
