"use client"

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

const data = [
  { month: "Jan", production: 186, preview: 80 },
  { month: "Feb", production: 305, preview: 200 },
  { month: "Mar", production: 237, preview: 120 },
  { month: "Apr", production: 173, preview: 190 },
  { month: "May", production: 209, preview: 130 },
  { month: "Jun", production: 264, preview: 140 },
]

const config = {
  production: { label: "Production" },
  preview: { label: "Preview" },
} satisfies ChartConfig

export function ChartBarMultiple() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Deploys by environment</CardTitle>
        <CardDescription>January to June</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={config} className="aspect-auto h-48">
          <BarChart data={data} barGap={2}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} interval="preserveStartEnd" />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <Bar dataKey="production" fill="var(--color-production)" radius={[4, 4, 0, 0]} maxBarSize={16} />
            <Bar dataKey="preview" fill="var(--color-preview)" radius={[4, 4, 0, 0]} maxBarSize={16} />
            <ChartLegend content={<ChartLegendContent />} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
