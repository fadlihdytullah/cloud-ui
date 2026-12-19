import type { ReactNode } from "react"
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, CheckIcon, XIcon } from "lucide-react"

import { AppLink } from "@/lib/ui-router"
import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Item } from "@/components/ui/item"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

import { CodeReveal } from "./code-reveal"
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

export const pre =
  "max-h-[28rem] overflow-auto p-3 font-mono text-xs leading-5 [font-variant-ligatures:none] [scrollbar-color:var(--pressed)_transparent] [scrollbar-width:thin]"

// ponytail: one highlighter for the whole build; colours switch with .dark in globals.css.
const highlighter = import("shiki").then(({ createHighlighter }) => createHighlighter({ themes: ["github-light-default", "github-dark-default"], langs: ["tsx", "xml"] }))

export async function highlight(code: string, lang: "tsx" | "xml", className = pre) {
  return (await highlighter).codeToHtml(code, {
    lang,
    themes: { light: "github-light-default", dark: "github-dark-default" },
    defaultColor: false,
    colorReplacements: { "github-light-default": { "#6e7781": "#59636e" } },
    transformers: [{ pre: (node) => void (node.properties = { class: className, tabindex: "0" }) }],
  })
}

export async function Code({ children, title }: { children: string; title?: string }) {
  const html = await highlight(children, title?.endsWith(".svg") ? "xml" : "tsx")
  return (
    <div className="overflow-hidden rounded-lg border bg-frame">
      {title && (
        <div className="flex h-9 items-center justify-between border-b pr-1 pl-3">
          <span className="font-mono text-xs text-muted-foreground">{title}</span>
          <CopyButton text={children} />
        </div>
      )}
      <div dangerouslySetInnerHTML={{ __html: html }} />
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
      <summary className={cn(buttonVariants({ variant: "ghost" }), "w-fit list-none [&::-webkit-details-marker]:hidden")}>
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
    "flex flex-1 flex-col gap-0.5 rounded-lg border p-3 transition-colors duration-150 hover:bg-hover hover:duration-0 focus-visible:outline-2 focus-visible:outline-ring"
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

/** A live example with its source one click away. */
export async function Example({ id, title, description, code, children }: { id?: string; title?: string; description?: string; code: string; children: ReactNode }) {
  return (
    <div id={id} className="flex scroll-mt-16 flex-col gap-3">
      {title && (
        <header className="flex flex-col gap-0.5">
          <h3 className="text-sm font-semibold">{title}</h3>
          {description && <p className="text-sm text-muted-foreground">{description}</p>}
        </header>
      )}
      <div className="overflow-hidden rounded-xl border">
        <div className="bg-dots flex min-h-48 items-center justify-center bg-card p-6 sm:p-10">
          <div className="flex w-full flex-col items-center">{children}</div>
        </div>
        <CodeReveal code={code}>
          <div dangerouslySetInnerHTML={{ __html: await highlight(code, "tsx", `${pre} line-numbers`) }} />
        </CodeReveal>
      </div>
    </div>
  )
}

export type PropRow = [name: string, type: string, defaultValue: string, description: string]

export function PropsTable({ name, base, rows }: { name: string; base?: string; rows: PropRow[] }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="font-mono text-sm font-semibold">{name}</h3>
        {base && (
          <AppLink href={base} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
            Base UI props
            <ArrowUpRightIcon aria-hidden className="size-3" />
          </AppLink>
        )}
      </div>
      {rows.length > 0 ? (
        <Table variant="framed" className="table-fixed">
          <TableHeader>
            <TableRow>
              <TableHead className="w-28 sm:w-40">Prop</TableHead>
              <TableHead>Type</TableHead>
              <TableHead className="w-20 sm:w-24">Default</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map(([prop, type, value, description]) => (
              <TableRow key={prop}>
                <TableCell className="align-top font-mono text-xs whitespace-normal [overflow-wrap:anywhere]">{prop}</TableCell>
                <TableCell className="align-top whitespace-normal">
                  <code className="font-mono text-xs text-muted-foreground">{type}</code>
                  <p className="mt-1 text-xs">{description}</p>
                </TableCell>
                <TableCell className="align-top font-mono text-xs whitespace-normal text-muted-foreground [overflow-wrap:anywhere]">{value}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      ) : (
        <p className="text-sm text-muted-foreground">No props of its own. Everything passes through.</p>
      )}
    </div>
  )
}

export function Guidelines({ dos, donts }: { dos: string[]; donts: string[] }) {
  const list = (title: string, items: string[], good: boolean) => (
    <Card variant="framed">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        {items.map((text) => (
          <Item key={text} className="flex-nowrap items-start">
            {good ? (
              <CheckIcon aria-hidden className="mt-0.5 size-4 shrink-0 text-success" />
            ) : (
              <XIcon aria-hidden className="mt-0.5 size-4 shrink-0 text-destructive" />
            )}
            <span>{prose(text)}</span>
          </Item>
        ))}
      </CardContent>
    </Card>
  )
  return (
    <div className="grid items-start gap-4 sm:grid-cols-2">
      {list("Do", dos, true)}
      {list("Don't", donts, false)}
    </div>
  )
}

/** Text with `inline code`, as written in the markdown docs. */
export const prose = (text: string) =>
  text.split(/(`[^`]+`)/).map((part, index) =>
    part.startsWith("`") ? (
      <code key={index} className="rounded-sm bg-foreground/5 px-1 py-0.5 font-mono text-xs text-foreground">
        {part.slice(1, -1)}
      </code>
    ) : (
      part
    )
  )

export function Prose({ children }: { children: string }) {
  return <p className="text-sm text-muted-foreground">{prose(children)}</p>
}
