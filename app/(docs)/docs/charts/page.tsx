import { readFileSync } from "node:fs"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { CopyText } from "../../copy-button"
import { DocPage, highlight, pre } from "../../doc"
import { ChartCode } from "./chart-code"
import { charts } from "./gallery"

export const metadata = { title: "Charts" }

const categories = [...new Set(charts.map((chart) => chart.category))]

export default async function ChartsPage() {
  const cards = await Promise.all(
    charts.map(async (chart) => {
      const code = readFileSync(`registry/charts/${chart.slug}.tsx`, "utf8")
      return { ...chart, code, html: await highlight(code, "tsx", `${pre} line-numbers`) }
    })
  )

  return (
    <DocPage
      wide
      eyebrow="Blocks"
      title="Charts"
      description="Ready-made charts for usage, billing and traffic. Neutral by default, one cobalt highlight for what matters. Each installs on its own and is yours to edit."
    >
      <Tabs defaultValue={categories[0]} className="gap-6">
        <TabsList>
          {categories.map((category) => (
            <TabsTrigger key={category} value={category}>
              {category}
            </TabsTrigger>
          ))}
        </TabsList>
        {categories.map((category) => (
          <TabsContent key={category} value={category} className="grid gap-6 lg:grid-cols-2">
            {cards
              .filter((chart) => chart.category === category)
              .map(({ slug, title, description, code, html, Component }) => (
                <section key={slug} id={slug} className="flex min-w-0 flex-col gap-2">
                  <div className="flex items-center justify-between gap-3 px-1">
                    <div className="flex min-w-0 flex-col">
                      <h2 className="text-sm font-medium">{title}</h2>
                      <p className="truncate text-xs text-muted-foreground">{description}</p>
                    </div>
                    <ChartCode title={title} path={`components/charts/${slug}.tsx`} code={code} html={html} />
                  </div>
                  <Component />
                  <CopyText text={`npx shadcn@latest add @cloud-ui/chart-${slug}`} className="self-start font-mono text-xs">
                    npx shadcn@latest add @cloud-ui/chart-{slug}
                  </CopyText>
                </section>
              ))}
          </TabsContent>
        ))}
      </Tabs>
    </DocPage>
  )
}
