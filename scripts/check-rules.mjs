import { readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"

const palette =
  "white|black|slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose"
const rules = [
  ["hardcoded colour, use a semantic token", /#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?)\(/],
  [
    "raw palette class, use a semantic token",
    new RegExp(`\\b(?:bg|text|border|ring|outline|fill|stroke|shadow|from|via|to|divide|decoration|caret|accent)-(?:${palette})\\b`),
  ],
  ["raw link, use AppLink from @/lib/ui-router", /<a(?=[\s>]|$)/, /^registry\/adapters\//],
  ["asChild is Radix, Base UI uses render", /\basChild\b/],
  ["Radix is not allowed, Base UI only", /from ["'](?:@radix-ui\/|radix-ui)/],
  ["framework router outside ui-router, import @/lib/ui-router", /from ["'](?:next\/(?:link|navigation|router)|@inertiajs\/)/, /^registry\/adapters\//],
]

const files = readdirSync("registry", { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile() && /\.(tsx?|css)$/.test(entry.name))
  .map((entry) => join(entry.parentPath, entry.name))

const failures = files.flatMap((file) =>
  readFileSync(file, "utf8")
    .split("\n")
    .flatMap((line, index) =>
      rules
        .filter(([, pattern, allowed]) => pattern.test(line) && !allowed?.test(file))
        .map(([message]) => `${file}:${index + 1} ${message}`)
    )
)

if (failures.length) {
  console.error(failures.join("\n"))
  process.exit(1)
}
console.log(`registry rules: ${files.length} files clean`)
