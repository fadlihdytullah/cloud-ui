import { readdir, readFile } from "node:fs/promises"
import { join } from "node:path"
import type { Metadata } from "next"

import { AppLink } from "@/lib/ui-router"
import { buttonVariants } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { Code, Command, DocPage, DocSection, highlight, Pager, pre, Prose } from "../../../doc"
import { blocks, components, examples, pages } from "../../../nav"
import { Screen } from "../../../screen"

export const dynamicParams = false

const slugOf = (src: string) => src.split("/").pop()!

export function generateStaticParams() {
  return examples.map((item) => ({ slug: slugOf(item.src) }))
}

const find = (slug: string) => examples.find((item) => slugOf(item.src) === slug)!

/** The page's component and the page helpers it imports, as they land in components/pages. */
async function pageFiles(name: string, seen = new Set<string>()): Promise<{ path: string; source: string }[]> {
  if (seen.has(name)) return []
  seen.add(name)
  const source = await readFile(join(process.cwd(), "registry", "pages", `${name}.tsx`), "utf8")
  const nested = await Promise.all([...source.matchAll(/@\/components\/pages\/([\w-]+)"/g)].map(([, other]) => pageFiles(other, seen)))
  return [{ path: `components/pages/${name}.tsx`, source }, ...nested.flat()]
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return { title: `${find((await params).slug).title} · Cloud UI` }
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug
  const item = find(slug)
  const index = pages.findIndex((page) => page.href === item.href)

  const entryPath = (await readdir(join(process.cwd(), "app", "examples", slug), { recursive: true })).find((path) => path.endsWith("page.tsx"))!
  const entry = { path: `app/examples/${slug}/${entryPath}`, source: await readFile(join(process.cwd(), "app", "examples", slug, entryPath), "utf8") }
  const files = [entry, ...(await pageFiles(slug))]
  const used = new Set(files.flatMap((file) => [...file.source.matchAll(/@\/components\/(?:ui|blocks)\/([\w-]+)"/g)].map((match) => match[1])))
  const parts = [...blocks, ...components].filter((part) => used.has(part.name))

  const next = `npx shadcn@latest add @cloud-ui/${slug}-page`
  const inertia = `npx shadcn@latest add @cloud-ui/${slug}-page-inertia`
  const routes: Record<string, string> = {
    settings: `Route::get('/examples/settings/{section?}', fn (?string $section = null) => Inertia::render('examples/settings', ['section' => $section]));`,
    projects: `Route::get('/examples/projects', fn () => Inertia::render('examples/projects', request()->only('status') + ['page' => request()->integer('page', 1)]));`,
    customers: `Route::get('/examples/customers', fn () => Inertia::render('examples/customers', request()->only('tab', 'status')));`,
  }
  const route = routes[slug] ?? `Route::inertia('/examples/${slug}', 'examples/${slug}');`
  const serverNote: Record<string, string> = {
    projects: "The page filters and pages its sample projects in the browser. A real app does that on the server and passes the page's rows and the total.",
    customers: "The page filters its sample invoices in the browser. A real app filters on the server and passes the rows and the total to `DataTable`.",
  }

  return (
    <DocPage eyebrow="Sample pages" title={item.title} description={item.description} wide>
      <Screen
        src={item.src}
        title={item.title}
        install={next}
        files={await Promise.all(files.map(async (file) => ({ path: file.path, code: file.source, html: await highlight(file.source, "tsx", `${pre} line-numbers`) })))}
      />

      <DocSection id="install" title="Installation" description="One command adds the whole page, its helpers and every component and block it uses.">
        <Tabs defaultValue="next" className="gap-3">
          <TabsList aria-label="Framework">
            <TabsTrigger value="next">Next.js</TabsTrigger>
            <TabsTrigger value="laravel">Laravel Inertia</TabsTrigger>
          </TabsList>
          <TabsContent value="next" className="flex flex-col gap-3">
            <Command>{next}</Command>
            <Prose>{`Open \`/examples/${slug}\`. The page lives in \`app/examples/${slug}\` and its code in \`components/pages\`; move and rename both freely.`}</Prose>
          </TabsContent>
          <TabsContent value="laravel" className="flex flex-col gap-3">
            <Command>{inertia}</Command>
            <Prose>{"Add the route to `routes/web.php`:"}</Prose>
            <Code title="routes/web.php">{route}</Code>
            <Prose>{"The page brings its own shell, so keep the starter's sidebar off it: in `resources/js/app.tsx`, next to `case name === 'welcome'`, return no layout for names that start with `examples/`."}</Prose>
          </TabsContent>
        </Tabs>
        <Prose>{"Needs a Cloud UI base preset first (see Installation). The data is sample data: wire it to your own before shipping."}</Prose>
        {serverNote[slug] && <Prose>{serverNote[slug]}</Prose>}
      </DocSection>

      <DocSection id="built-with" title="Built with" description="Open one to see its options and guidelines.">
        <div className="flex flex-wrap gap-1.5">
          {parts.map((part) => (
            <AppLink
              key={part.name}
              href={part.type === "registry:block" ? `/docs/blocks/${part.name}` : `/docs/${part.name}`}
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              {part.title}
            </AppLink>
          ))}
        </div>
      </DocSection>

      <Pager previous={pages[index - 1]} next={pages[index + 1]} />
    </DocPage>
  )
}
