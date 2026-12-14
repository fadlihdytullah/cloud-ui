import { ArrowRightIcon, LayersIcon, MousePointerClickIcon, SquareDashedMousePointerIcon } from "lucide-react"

import { AppLink } from "@/lib/ui-router"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Item, ItemContent, ItemDescription, ItemTitle } from "@/components/ui/item"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { Command, DocPage, DocSection } from "./doc"
import { NavIcon } from "./icons"
import { blocks, components, examples } from "./nav"

const principles = [
  { icon: LayersIcon, title: "Quiet surfaces", text: "Neutral greys step from frame to page to card. Hairline borders, no glow." },
  { icon: MousePointerClickIcon, title: "One accent", text: "Cobalt marks focus, selection and switches. The main action is solid, not coloured. Status colours only mean status." },
  { icon: SquareDashedMousePointerIcon, title: "Dense, still easy to hit", text: "13 px text and 28 px controls on desktop, 40 px targets on touch screens." },
]

const tile =
  "group flex h-full flex-col gap-1 rounded-lg border bg-card p-4 outline-none transition-colors duration-150 hover:bg-pressed hover:duration-0 focus-visible:outline-2 focus-visible:outline-ring"

export default function Page() {
  return (
    <DocPage
      eyebrow="Get started"
      title="Cloud UI"
      description="Components, blocks and rules for Laravel Inertia and Next.js apps, on Base UI and Tailwind v4. You copy the code into your app and own it from there."
      toc={[
        { id: "install", title: "Installation" },
        { id: "components", title: "Components" },
        { id: "blocks", title: "Blocks" },
        { id: "examples", title: "Sample pages" },
      ]}
    >
      <ul className="grid gap-3 sm:grid-cols-3">
        {principles.map((item) => (
          <li key={item.title} className="contents">
            <Card>
              <CardHeader className="gap-1">
                <span className="mb-1 grid size-8 place-items-center rounded-md bg-foreground/10">
                  <item.icon aria-hidden className="size-4" />
                </span>
                <CardTitle>{item.title}</CardTitle>
                <CardDescription className="leading-5">{item.text}</CardDescription>
              </CardHeader>
            </Card>
          </li>
        ))}
      </ul>

      <DocSection id="install" title="Installation" description="Run once in a new app. It writes the tokens, Inter, the router adapter and the agent rules.">
        <Tabs defaultValue="next" className="gap-3">
          <TabsList aria-label="Framework">
            <TabsTrigger value="next">Next.js</TabsTrigger>
            <TabsTrigger value="laravel">Laravel Inertia</TabsTrigger>
          </TabsList>
          <TabsContent value="next">
            <Command>npx shadcn@latest init https://&lt;registry-domain&gt;/r/base-next.json</Command>
          </TabsContent>
          <TabsContent value="laravel">
            <Command>npx shadcn@latest init https://&lt;registry-domain&gt;/r/base-inertia.json --force --no-reinstall</Command>
          </TabsContent>
        </Tabs>
      </DocSection>

      <DocSection id="components" title="Components" description={`${components.length} primitives. Add one with npx shadcn@latest add @cloud-ui/<name>.`}>
        <ul className="grid gap-3 sm:grid-cols-2">
          {components.map((item) => (
            <li key={item.name}>
              <AppLink href={`/docs/${item.name}`} className={`${tile} flex-row items-start gap-3`}>
                <span className="grid size-8 shrink-0 place-items-center rounded-md bg-foreground/10">
                  <NavIcon name={item.name} className="size-4" />
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="flex items-center justify-between text-sm font-medium">
                    {item.title}
                    <ArrowRightIcon aria-hidden className="size-3.5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                  </span>
                  <span className="line-clamp-2 text-xs text-muted-foreground">{item.description}</span>
                </span>
              </AppLink>
            </li>
          ))}
        </ul>
      </DocSection>

      <DocSection id="blocks" title="Blocks" description="Whole screens. They install into components/blocks; each page shows one live on a desktop, tablet or phone screen.">
        <Card variant="framed">
          <CardContent>
            {blocks.map((item) => (
              <AppLink
                key={item.name}
                href={`/docs/blocks/${item.name}`}
                className="group block outline-none transition-colors duration-150 hover:bg-hover hover:duration-0 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
              >
                <Item className="flex-nowrap">
                  <NavIcon name={item.name} className="size-4 shrink-0 text-muted-foreground" />
                  <ItemContent>
                    <ItemTitle>{item.title}</ItemTitle>
                    <ItemDescription className="truncate">{item.description}</ItemDescription>
                  </ItemContent>
                  <ArrowRightIcon aria-hidden className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground" />
                </Item>
              </AppLink>
            ))}
          </CardContent>
        </Card>
      </DocSection>

      <DocSection id="examples" title="Sample pages" description="A small app built only from the blocks and components above.">
        <ul className="grid gap-3 sm:grid-cols-2">
          {examples.map((item) => (
            <li key={item.href}>
              <AppLink href={item.href} className={tile}>
                <span className="flex items-center justify-between text-sm font-medium">
                  <span className="flex items-center gap-2">
                    <NavIcon name={item.icon} className="size-4 text-muted-foreground" />
                    {item.title}
                  </span>
                  <ArrowRightIcon aria-hidden className="size-4 text-muted-foreground transition-colors group-hover:text-foreground" />
                </span>
                <span className="text-xs text-muted-foreground">{item.description}</span>
              </AppLink>
            </li>
          ))}
        </ul>
      </DocSection>
    </DocPage>
  )
}
