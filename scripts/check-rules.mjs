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

const appRules = [
  ...rules.filter(([message]) => !message.startsWith("framework router")),
  [
    "framework router, import @/lib/ui-router",
    /from ["']next\/(?:link|router)["']|\b(?:useRouter|usePathname)\b.*from ["']next\/navigation["']|\bLink\b.*from ["']@inertiajs\//,
  ],
  [
    "raw element the registry has, add it from @cloud-ui",
    /<(?:button|select|table|dialog)(?=[\s>/]|$)|<input(?![^>]*type=["'](?:hidden|file|checkbox|radio)["'])(?=[\s>/]|$)/,
  ],
  [
    "component the registry has, add it from @cloud-ui",
    /\b(?:function|const|class)\s+(?:Button|Input|Select|Switch|Badge|Card|Dialog|DropdownMenu|Tabs|Table|Toast|Toaster|Tooltip|AppShell|DataTable|SettingsForm|LoginForm)\b/,
  ],
]

const [mode, ...appFiles] = process.argv.slice(2)
const checked = mode === "--app" ? appRules : rules
if (mode === "--app" && !appFiles.length) {
  console.error("usage: check-rules.mjs --app <files written for the app, without components/ui, components/blocks and lib>")
  process.exit(1)
}

const files =
  mode === "--app"
    ? appFiles
    : readdirSync("registry", { recursive: true, withFileTypes: true })
        .filter((entry) => entry.isFile() && /\.(tsx?|css)$/.test(entry.name))
        .map((entry) => join(entry.parentPath, entry.name))

const failures = files.flatMap((file) =>
  readFileSync(file, "utf8")
    .split("\n")
    .flatMap((line, index) =>
      checked
        .filter(([, pattern, allowed]) => pattern.test(line) && !allowed?.test(file))
        .map(([message]) => `${file}:${index + 1} ${message}`)
    )
)

if (failures.length) {
  console.error(failures.join("\n"))
  process.exit(1)
}
console.log(`${mode === "--app" ? "app" : "registry"} rules: ${files.length} files clean`)
