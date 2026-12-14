import type { ReactNode } from "react"
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react"

import { AppLink } from "@/lib/ui-router"
import { cn } from "@/lib/utils"

import { CopyButton } from "./copy-button"
import { Toc } from "./toc"

export function DocPage({
  eyebrow,
  title,
  description,
  toc,
  wide,
  children,
}: {
  eyebrow: string
  title: string
  description?: ReactNode
  toc?: { id: string; title: string }[]
  /** Full content width for screen previews. Leaves out the table of contents. */
  wide?: boolean
  children: ReactNode
}) {
  return (
    <div className={cn("mx-auto flex w-full gap-12 px-4 py-8 md:px-10 md:py-14", wide ? "max-w-7xl" : "max-w-5xl")}>
      <main className={cn("flex min-w-0 flex-1 flex-col gap-12", !wide && "max-w-3xl")}>
        <header className="flex flex-col gap-2">
          <p className="text-xs font-medium text-muted-foreground">{eyebrow}</p>
          <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
          {description && <p className="max-w-xl text-[0.9375rem] leading-6 text-pretty text-muted-foreground">{description}</p>}
        </header>
        {children}
      </main>
      {toc && !wide && (
        <aside className="hidden w-44 shrink-0 xl:block">
          <Toc items={toc} />
        </aside>
      )}
    </div>
  )
}

export function DocSection({ id, title, description, children }: { id: string; title: string; description?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="flex scroll-mt-16 flex-col gap-3">
      <header className="flex flex-col gap-0.5">
        <h2 id={`${id}-title`} className="text-[0.9375rem] font-semibold">
          {title}
        </h2>
        {description && <p className="text-sm text-muted-foreground">{description}</p>}
      </header>
      {children}
    </section>
  )
}

export function Command({ children }: { children: string }) {
  return (
    <div className="flex items-center gap-2 rounded-lg border bg-frame py-1 pr-1 pl-3">
      <span aria-hidden className="font-mono text-xs text-muted-foreground select-none">
        $
      </span>
      <code className="min-w-0 flex-1 overflow-x-auto py-1.5 font-mono text-xs whitespace-nowrap">{children}</code>
      <CopyButton text={children} />
    </div>
  )
}

export function Code({ children, title }: { children: string; title?: string }) {
  return (
    <div className="overflow-hidden rounded-lg border bg-frame">
      {title && (
        <div className="flex h-9 items-center justify-between border-b pr-1 pl-3">
          <span className="font-mono text-xs text-muted-foreground">{title}</span>
          <CopyButton text={children} />
        </div>
      )}
      <pre className="max-h-[28rem] overflow-auto p-3 font-mono text-xs leading-5 [font-variant-ligatures:none] [scrollbar-color:var(--pressed)_transparent] [scrollbar-width:thin]">
        <code>{children}</code>
      </pre>
    </div>
  )
}

/** The import line for every value a registry file exports. */
export function ImportCode({ source, from }: { source: string; from: string }) {
  const names =
    source
      .match(/export \{([^}]*)\}/)?.[1]
      .split(",")
      .map((part) => part.trim())
      .filter((part) => part && !part.startsWith("type ")) ?? []
  return (
    <Code title="Import">
      {names.length > 3
        ? `import {\n${names.map((name) => `  ${name},`).join("\n")}\n} from "${from}"`
        : `import { ${names.join(", ")} } from "${from}"`}
    </Code>
  )
}

export function SourceDetails({ source, path }: { source: string; path: string }) {
  return (
    <details className="group rounded-lg">
      <summary className="flex h-8 w-fit cursor-pointer list-none items-center gap-1.5 rounded-md px-2.5 text-sm font-medium text-muted-foreground outline-none hover:bg-hover hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
        <span className="group-open:hidden">Show {path.split("/").pop()}</span>
        <span className="hidden group-open:inline">Hide source</span>
      </summary>
      <div className="mt-2">
        <Code title={path}>{source}</Code>
      </div>
    </details>
  )
}

type Neighbour = { title: string; href: string } | undefined

export function Pager({ previous, next }: { previous: Neighbour; next: Neighbour }) {
  const card =
    "flex flex-1 flex-col gap-0.5 rounded-lg border p-3 outline-none transition-colors duration-150 hover:bg-hover hover:duration-0 focus-visible:outline-2 focus-visible:outline-ring"
  return (
    <nav aria-label="Pages" className="flex gap-3 border-t pt-6">
      {previous ? (
        <AppLink href={previous.href} className={card}>
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <ArrowLeftIcon aria-hidden className="size-3.5" />
            Previous
          </span>
          <span className="text-sm font-medium">{previous.title}</span>
        </AppLink>
      ) : (
        <span className="flex-1" />
      )}
      {next ? (
        <AppLink href={next.href} className={`${card} items-end text-right`}>
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            Next
            <ArrowRightIcon aria-hidden className="size-3.5" />
          </span>
          <span className="text-sm font-medium">{next.title}</span>
        </AppLink>
      ) : (
        <span className="flex-1" />
      )}
    </nav>
  )
}
