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
  ["motion: transition named properties, ease-out, 300ms at most", /\btransition-all\b|\bease-in\b(?!-)|\bease-linear\b|\bduration-(?:[4-9]\d\d|\d{4})\b/],
  [
    "outline-none cancels focus-visible:outline-*, drop it",
    /\boutline-none\b[^"'`\n]*focus-visible:outline-|focus-visible:outline-[^"'`\n]*\boutline-none\b/,
  ],
  ["Radix is not allowed, Base UI only", /from ["'](?:@radix-ui\/|radix-ui)/],
  ["Base UI internals are private, use its public parts", /from ["']@base-ui\/react\/internals\//],
  ["Base UI Form directly, import Form from @/components/ui/form", /from ["']@base-ui\/react\/form["']/, /^registry\/ui\/form\.tsx$/],
  ["framework router outside ui-router, import @/lib/ui-router", /from ["'](?:next\/(?:link|navigation|router)|@inertiajs\/)/, /^registry\/adapters\//],
]

const appRules = [
  ...rules.filter(([message]) => !message.startsWith("framework router")),
  ["hardcoded colour, use a semantic token", /\b(?:oklch|oklab|lch|lab)\(/, /\.css$/],
  [
    "framework router, import @/lib/ui-router",
    /from\s*["']next\/(?:link|router)["']|\b(?:useRouter|usePathname)\b[^;"']*?from\s*["']next\/navigation["']|\bLink\b[^;"']*?from\s*["']@inertiajs\//,
  ],
  [
    "raw element the registry has, add it from @cloud-ui",
    /<(?:button|select|table|dialog|textarea)(?=[\s>/])|<input(?=[\s>/])(?!(?:(?!\/>|<\/input>)[\s\S])*?type=["']hidden["'])/,
  ],
  [
    "component the registry has, add it from @cloud-ui",
    /\b(?:function|const|class)\s+(?:Button|Input|Select|Switch|Badge|Card|Dialog|Sheet|DropdownMenu|Tabs|Table|Toast|Toaster|Tooltip|Field|Form|Textarea|FileUpload|Checkbox|RadioGroup|AlertDialog|Combobox|CommandDialog|Popover|Alert|Empty|DescriptionList|Item|Avatar|Skeleton|ChartContainer|Sparkline|Meter|Tracker|BarList|ToggleGroup|Separator|Spinner|ButtonGroup|ButtonGroupText|ButtonGroupSeparator|InputGroup|Breadcrumb|BreadcrumbSeparator|Pagination|Calendar|DatePicker|DateRangePicker|PasswordInput|PasswordRules|PasswordMeter|AppShell|SidebarShell|UserMenu|DataTable|SettingsForm|LoginForm|PageHeader|FormPage|FormSection|FormActions)\b/,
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

const failures = files.flatMap((file) => {
  const source = readFileSync(file, "utf8")
  return checked
    .filter(([, , allowed]) => !allowed?.test(file))
    .flatMap(([message, pattern]) =>
      [...source.matchAll(new RegExp(pattern.source, "g"))].map(
        (match) => `${file}:${source.slice(0, match.index).split("\n").length} ${message}`
      )
    )
})

if (failures.length) {
  console.error(failures.join("\n"))
  process.exit(1)
}
console.log(`${mode === "--app" ? "app" : "registry"} rules: ${files.length} files clean`)
