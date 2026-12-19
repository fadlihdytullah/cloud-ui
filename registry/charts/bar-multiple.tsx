"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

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
        <CardTitle>1,374 production deploys</CardTitle>
        <CardDescription>January to June, with 860 previews</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={config} className="aspect-auto h-48">
          <BarChart data={data} barGap={2}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} interval="preserveStartEnd" />
            <YAxis tickLine={false} axisLine={false} width={32} />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <Bar animationDuration={300} animationEasing="ease-out" dataKey="production" fill="var(--color-production)" radius={[4, 4, 0, 0]} maxBarSize={16} />
            <Bar animationDuration={300} animationEasing="ease-out" dataKey="preview" fill="var(--color-preview)" radius={[4, 4, 0, 0]} maxBarSize={16} />
            <ChartLegend content={<ChartLegendContent />} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
