import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Item, ItemActions, ItemContent, ItemDescription, ItemTitle } from "@/components/ui/item"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

import { DocPage, DocSection, Guidelines, Pager } from "../../doc"
import { pages } from "../../nav"

const scale = [
  { role: "Page title", className: "text-xl font-semibold tracking-tight", spec: "20 / 28 · 600", sample: "Workspace settings", use: "The h1, once per page" },
  { role: "Stat", className: "text-2xl font-semibold tracking-tight tabular-nums", spec: "24 / 32 · 600", sample: "$1,284.50", use: "Dashboard numbers" },
  { role: "Section heading", className: "text-md font-semibold", spec: "15 / 22 · 600", sample: "Notifications", use: "Page sections, dialog and sheet titles" },
  { role: "Card title", className: "text-sm font-semibold", spec: "13 / 20 · 600", sample: "Instances", use: "CardTitle, settings sections" },
  { role: "Label", className: "text-sm font-medium", spec: "13 / 20 · 530", sample: "Billing email", use: "Buttons, field labels, row titles" },
  { role: "Body", className: "text-sm", spec: "13 / 20 · 440", sample: "Deploys run on every push to main.", use: "Text, table cells, inputs" },
  { role: "Caption", className: "text-xs text-muted-foreground", spec: "12 / 16 · 440", sample: "Last deployed 12 minutes ago", use: "Descriptions, metadata, help" },
]

const rules = [
  {
    title: "Numbers",
    detail: "Every table, stat and row value uses tabular-nums (Table and ItemActions already do), and number columns align right, head and cells both.",
  },
  {
    title: "Colour",
    detail: "Two inks only: text-foreground for what people read, text-muted-foreground for what explains it. text-destructive is for error messages, never for emphasis.",
  },
  {
    title: "Wrapping",
    detail: "Headings use text-balance, paragraphs text-pretty and a max-w-xl measure. In rows, truncate the title with min-w-0 on its parent so the value on the right never moves.",
  },
  {
    title: "Touch screens",
    detail: "Inputs grow to 16 px on coarse pointers so iOS does not zoom in. The components do it; don't set text-sm on an input yourself.",
  },
  {
    title: "Writing",
    detail: "Sentence case everywhere. Buttons say the verb and its object: Delete workspace, not OK. Errors say how to fix it.",
  },
]

const index = pages.findIndex((page) => page.href === "/docs/typography")

export const metadata = { title: "Typography · Cloud UI" }

export default function Page() {
  return (
    <DocPage
      eyebrow="Get started"
      title="Typography"
      description="One family, seven roles. Pick the role, not a size: each maps to one set of Tailwind classes."
      toc={[
        { id: "typeface", title: "Typeface" },
        { id: "scale", title: "Scale" },
        { id: "hierarchy", title: "Hierarchy" },
        { id: "rules", title: "Rules" },
        { id: "guidelines", title: "Guidelines" },
      ]}
    >
      <DocSection
        id="typeface"
        title="Typeface"
        description="Inter, set as font-sans by the base preset. Weights sit a little off the usual stops so 13 px text stays crisp on screen."
      >
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            { weight: "440", name: "Regular", className: "font-normal", use: "font-normal · body" },
            { weight: "530", name: "Medium", className: "font-medium", use: "font-medium · labels" },
            { weight: "600", name: "Semibold", className: "font-semibold", use: "font-semibold · titles" },
          ].map((item) => (
            <Card key={item.weight}>
              <CardHeader className="gap-2">
                <span aria-hidden className={`text-3xl tracking-tight ${item.className}`}>
                  Aa
                </span>
                <CardTitle>
                  {item.name} {item.weight}
                </CardTitle>
                <CardDescription className="font-mono">{item.use}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </DocSection>

      <DocSection id="scale" title="Scale" description="Size / line height · weight, in px. Nothing goes below 12 px or above 24 px inside the app.">
        <Table variant="framed" className="table-fixed">
          <TableHeader>
            <TableRow>
              <TableHead className="w-[45%]">Role</TableHead>
              <TableHead>Classes</TableHead>
              <TableHead className="w-28 text-right">Spec</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {scale.map((row) => (
              <TableRow key={row.role}>
                <TableCell className="whitespace-normal">
                  <p className={`truncate ${row.className}`}>{row.sample}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {row.role} · {row.use}
                  </p>
                </TableCell>
                <TableCell className="font-mono text-xs whitespace-normal text-muted-foreground">{row.className}</TableCell>
                <TableCell className="text-right font-mono text-xs text-muted-foreground">{row.spec}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </DocSection>

      <DocSection id="hierarchy" title="Hierarchy" description="The roles together on one screen. Below the page title, weight and ink carry the order, not size.">
        <div className="bg-dots flex justify-center rounded-xl border bg-card p-6 sm:p-10">
          <div className="flex w-full max-w-md flex-col gap-5">
            <header className="flex flex-col gap-1">
              <h3 className="text-xl font-semibold tracking-tight text-balance">Usage</h3>
              <p className="text-sm text-muted-foreground">1 Dec to 31 Dec. Billed on 1 Jan.</p>
            </header>
            <Card variant="framed">
              <CardHeader>
                <CardTitle>Servers</CardTitle>
                <CardDescription>3 instances in Singapore</CardDescription>
                <CardAction className="text-sm font-medium tabular-nums">$16.76</CardAction>
              </CardHeader>
              <CardContent>
                {[
                  { name: "web-1", detail: "171 hours at $0.018 per hour", cost: "$3.05" },
                  { name: "worker", detail: "274 hours at $0.039 per hour", cost: "$10.60" },
                ].map((row) => (
                  <Item key={row.name}>
                    <ItemContent>
                      <ItemTitle>{row.name}</ItemTitle>
                      <ItemDescription>{row.detail}</ItemDescription>
                    </ItemContent>
                    <ItemActions className="font-medium">{row.cost}</ItemActions>
                  </Item>
                ))}
              </CardContent>
            </Card>
            <div className="flex items-center justify-between gap-3">
              <Badge variant="success">Paid</Badge>
              <Button variant="outline">View invoices</Button>
            </div>
          </div>
        </div>
      </DocSection>

      <DocSection id="rules" title="Rules">
        <Card variant="framed">
          <CardContent>
            {rules.map((rule) => (
              <Item key={rule.title} className="items-start">
                <ItemContent className="basis-24 grow-0">
                  <ItemTitle>{rule.title}</ItemTitle>
                </ItemContent>
                <p className="min-w-0 flex-1 basis-64 text-sm text-muted-foreground">{rule.detail}</p>
              </Item>
            ))}
          </CardContent>
        </Card>
      </DocSection>

      <DocSection id="guidelines" title="Guidelines">
        <Guidelines
          dos={[
            "Use one page title per screen. Below it, only stats and section headings are larger than 13 px.",
            "Show order with weight and muted ink before reaching for size.",
            "Keep captions to one line in rows; move longer help into a Field description.",
          ]}
          donts={[
            "Don't use font-bold, text-base or text-lg in the app.",
            "Don't write in ALL CAPS or Title Case, except proper names.",
            "Don't colour text for emphasis; status colours mean status.",
          ]}
        />
      </DocSection>

      <Pager previous={pages[index - 1]} next={pages[index + 1]} />
    </DocPage>
  )
}
