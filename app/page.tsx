import registry from "@/registry.json"
import theme from "@/registry/base/theme.json"

import { Demo } from "./demos"
import { ThemeToggle } from "./theme-toggle"

const components = registry.items.filter((item) => item.type === "registry:ui")
const colors = Object.keys(theme.cssVars.light).filter((name) => name !== "radius" && !name.endsWith("foreground"))
const blocks = registry.items.filter((item) => item.type === "registry:block")
const sections = [{ name: "blocks", title: "Blocks" }, { name: "colors", title: "Colours" }, ...components]

export default function Page() {
  return (
    <div className="mx-auto max-w-5xl px-4 md:px-6">
      <header className="flex items-center justify-between gap-4 border-b py-5">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Cloud UI</h1>
          <p className="text-sm text-muted-foreground">
            Base UI components for Laravel Inertia and Next.js, installed from <a className="underline underline-offset-4" href="/r/registry.json">/r</a>.
          </p>
        </div>
        <ThemeToggle />
      </header>
      <div className="flex gap-10 py-8">
        <nav aria-label="Components" className="sticky top-8 hidden w-40 shrink-0 self-start md:block">
          <ul className="flex flex-col text-sm">
            {sections.map((section) => (
              <li key={section.name}>
                <a className="block rounded-sm px-2 py-1 text-muted-foreground hover:bg-accent hover:text-foreground" href={`#${section.name}`}>
                  {section.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <main className="flex min-w-0 flex-1 flex-col gap-12">
          <section id="blocks" className="scroll-mt-8">
            <h2 className="mb-3 font-semibold">Blocks</h2>
            <ul className="divide-y rounded-lg border bg-card">
              {blocks.map((block) => (
                <li key={block.name} className="p-4">
                  <a className="font-medium underline underline-offset-4" href={`/blocks/${block.name}`}>
                    {block.title}
                  </a>
                  <p className="text-sm text-muted-foreground">{block.description}</p>
                  <code className="mt-1 block overflow-x-auto font-mono text-xs whitespace-nowrap text-muted-foreground">
                    npx shadcn@latest add @cloud-ui/{block.name}
                  </code>
                </li>
              ))}
            </ul>
          </section>
          <section id="colors" className="scroll-mt-8">
            <h2 className="mb-3 font-semibold">Colours</h2>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {colors.map((name) => (
                <li key={name} className="text-xs text-muted-foreground">
                  <span className="mb-1 block h-10 rounded-md border" style={{ background: `var(--${name})` }} />
                  {name}
                </li>
              ))}
            </ul>
          </section>
          {components.map((component) => (
            <section key={component.name} id={component.name} className="scroll-mt-8">
              <h2 className="font-semibold">{component.title}</h2>
              <p className="text-sm text-muted-foreground">{component.description}</p>
              <code className="mt-2 block overflow-x-auto font-mono text-xs whitespace-nowrap text-muted-foreground">
                npx shadcn@latest add @cloud-ui/{component.name}
              </code>
              <div data-demo={component.name} className="mt-3 rounded-lg border bg-card p-5"><Demo name={component.name} /></div>
            </section>
          ))}
        </main>
      </div>
    </div>
  )
}
