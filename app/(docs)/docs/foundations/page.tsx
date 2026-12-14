import theme from "@/registry/base/theme.json"

import { Card, CardContent } from "@/components/ui/card"
import { Item, ItemActions, ItemContent, ItemDescription, ItemTitle } from "@/components/ui/item"

import { DocPage, DocSection, Pager } from "../../doc"
import { pages } from "../../nav"

const tokens = theme.cssVars.light
const dark: Record<string, string> = theme.cssVars.dark
const swatchGroups = [
  { title: "Surfaces", description: "Each step lifts the next: frame, page, card. Values are light · dark.", names: ["frame", "background", "card", "popover", "secondary", "muted"] },
  { title: "Ink", description: "Primary text and the quieter one for labels and help.", names: ["foreground", "muted-foreground"] },
  { title: "Interaction", description: "Buttons are neutral: solid for the main action, tonal for the rest. Cobalt marks focus and selection only. Hover and selection are translucent, so they work on any surface.", names: ["solid", "primary", "ring", "hover", "pressed", "tonal", "tonal-hover", "border", "input", "shade"] },
  { title: "Status", description: "Only for state: never for decoration.", names: ["success", "warning", "destructive"] },
] satisfies { title: string; description: string; names: (keyof typeof tokens)[] }[]

const type = [
  { role: "Page title", spec: "20 · 600", className: "text-xl font-semibold tracking-tight", sample: "Workspace settings" },
  { role: "Section title", spec: "15 · 600", className: "text-[0.9375rem] font-semibold", sample: "Notifications" },
  { role: "Body and controls", spec: "13 · 440", className: "text-sm", sample: "Deploys run on every push to main." },
  { role: "Label", spec: "13 · 530", className: "text-sm font-medium", sample: "Billing email" },
  { role: "Caption", spec: "12 · 440", className: "text-xs text-muted-foreground", sample: "Last deployed 12 minutes ago" },
  { role: "Numbers", spec: "tabular", className: "text-sm tabular-nums", sample: "1,284.50 · 32.4 GB · 08:41" },
]

const radii = [
  { name: "sm", value: "4px", className: "rounded-sm", use: "Small buttons, kbd" },
  { name: "md", value: "6px", className: "rounded-md", use: "Buttons, inputs, menu items" },
  { name: "lg", value: "8px", className: "rounded-lg", use: "Cards, menus, tables" },
  { name: "xl", value: "12px", className: "rounded-xl", use: "Panes and dialogs" },
]

const motion = [
  { rule: "Hover enters at once", detail: "Colour fades out over 150 ms, never in." },
  { rule: "Ease out, under 200 ms", detail: "cubic-bezier(0.23, 1, 0.32, 1) for menus, dialogs and switches." },
  { rule: "Only transform, opacity and colour move", detail: "Never width, height, padding or margin." },
  { rule: "Keyboard moves are instant", detail: "Reduced motion drops transforms and keeps colour cues." },
]

const index = pages.findIndex((page) => page.href === "/docs/foundations")

export const metadata = { title: "Foundations · Cloud UI" }

export default function Page() {
  return (
    <DocPage
      eyebrow="Get started"
      title="Foundations"
      description="Tokens every component reads. They come with the base preset and switch with the dark class on their own."
      toc={[
        ...swatchGroups.map((group) => ({ id: group.title.toLowerCase(), title: group.title })),
        { id: "typography", title: "Typography" },
        { id: "radius", title: "Radius and density" },
        { id: "motion", title: "Motion" },
      ]}
    >
      {swatchGroups.map((group) => (
        <DocSection key={group.title} id={group.title.toLowerCase()} title={group.title} description={group.description}>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {group.names.map((name) => (
              <li key={name} className="overflow-hidden rounded-lg border bg-card">
                <span className="block h-14 border-b" style={{ background: `var(--${name})` }} />
                <span className="flex flex-col gap-0.5 px-3 py-2">
                  <code className="font-mono text-xs font-medium">{name}</code>
                  <span className="flex gap-2 font-mono text-[11px] text-muted-foreground uppercase">
                    <span title="Light">{tokens[name]}</span>
                    <span aria-hidden>·</span>
                    <span title="Dark">{dark[name]}</span>
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </DocSection>
      ))}

      <DocSection id="typography" title="Typography" description="Inter at optical weights 440 and 530. Controls are 13 px and grow to 15 px on touch screens.">
        <Card variant="framed">
          <CardContent>
            {type.map((row) => (
              <Item key={row.role} className="items-baseline gap-x-6">
                <span className={row.className}>{row.sample}</span>
                <ItemActions className="gap-3 text-xs text-muted-foreground">
                  <span>{row.role}</span>
                  <span className="font-mono">{row.spec}</span>
                </ItemActions>
              </Item>
            ))}
          </CardContent>
        </Card>
      </DocSection>

      <DocSection id="radius" title="Radius and density" description="A 4 px grid. Rows are 44 px, controls 28 to 30 px, 36 to 40 px on touch.">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {radii.map((radius) => (
            <li key={radius.name} className="flex flex-col gap-2 rounded-lg border bg-card p-3">
              <span aria-hidden className={`block h-12 border border-input bg-foreground/5 ${radius.className}`} />
              <span className="flex items-baseline justify-between">
                <code className="font-mono text-xs font-medium">{radius.name}</code>
                <span className="font-mono text-xs text-muted-foreground">{radius.value}</span>
              </span>
              <span className="text-xs text-muted-foreground">{radius.use}</span>
            </li>
          ))}
        </ul>
      </DocSection>

      <DocSection id="motion" title="Motion" description="Motion explains a change. It never decorates.">
        <Card variant="framed">
          <CardContent>
            {motion.map((item) => (
              <Item key={item.rule}>
                <ItemContent>
                  <ItemTitle className="whitespace-normal">{item.rule}</ItemTitle>
                  <ItemDescription>{item.detail}</ItemDescription>
                </ItemContent>
              </Item>
            ))}
          </CardContent>
        </Card>
      </DocSection>

      <Pager previous={pages[index - 1]} next={pages[index + 1]} />
    </DocPage>
  )
}
