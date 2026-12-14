import { blocks, components, examples, registryUrl } from "@/app/(docs)/nav"

export const dynamic = "force-static"

const link = (title: string, href: string, description?: string) => `- [${title}](${registryUrl}${href})${description ? `: ${description}` : ""}`

export function GET() {
  const text = [
    "# Cloud UI",
    "",
    "> A shadcn registry on Base UI and Tailwind v4 for Next.js and Laravel Inertia apps. Code is copied into the app with the shadcn CLI; add items with the @cloud-ui namespace.",
    "",
    "Install a preset once, then add items: `npx shadcn@latest add @cloud-ui/<name>`. Every component has examples named `<name>-demo` and `<name>-demo-<case>`. Rules for agents ship as AGENTS.md with the preset and are in llms-full.txt.",
    "",
    "## Docs",
    link("Installation", "/docs/installation", "new and existing apps, AI agent setup, updates"),
    link("Foundations", "/docs/foundations", "colour tokens, radius, motion"),
    link("Typography", "/docs/typography", "type roles and their classes"),
    link("Full text for agents", "/llms-full.txt", "rules, and every component's usage, guidelines and examples"),
    "",
    "## Components",
    ...components.map((item) => link(item.title, `/docs/${item.name}`, item.description)),
    "",
    "## Blocks",
    ...blocks.map((item) => link(item.title, `/docs/blocks/${item.name}`, item.description)),
    "",
    "## Optional",
    link("Registry index", "/r/registry.json", "every item, including examples"),
    ...examples.map((item) => link(`Sample page: ${item.title}`, item.href, item.description)),
  ].join("\n")
  return new Response(`${text}\n`, { headers: { "content-type": "text/plain; charset=utf-8" } })
}
