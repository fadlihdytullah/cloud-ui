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
  { week: "W1", compute: 120, storage: 48, bandwidth: 22 },
  { week: "W2", compute: 132, storage: 50, bandwidth: 30 },
  { week: "W3", compute: 101, storage: 51, bandwidth: 26 },
  { week: "W4", compute: 158, storage: 53, bandwidth: 41 },
  { week: "W5", compute: 146, storage: 55, bandwidth: 38 },
  { week: "W6", compute: 171, storage: 58, bandwidth: 44 },
]

const config = {
  compute: { label: "Compute" },
  storage: { label: "Storage", color: "var(--chart-2)" },
  bandwidth: { label: "Bandwidth", color: "var(--chart-3)" },
} satisfies ChartConfig

// Segments are split by a 2px gap in the card colour, not by an outline.
export function ChartBarStacked() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Spend by product</CardTitle>
        <CardDescription>Last 6 weeks, in dollars</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={config} className="aspect-auto h-48">
          <BarChart data={data}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="week" tickLine={false} axisLine={false} tickMargin={8} interval="preserveStartEnd" />
            <ChartTooltip cursor={false} content={<ChartTooltipContent formatValue={(value) => `$${value}`} />} />
            <Bar dataKey="compute" stackId="a" fill="var(--color-compute)" stroke="var(--color-card)" strokeWidth={2} maxBarSize={24} />
            <Bar dataKey="storage" stackId="a" fill="var(--color-storage)" stroke="var(--color-card)" strokeWidth={2} maxBarSize={24} />
            <Bar dataKey="bandwidth" stackId="a" fill="var(--color-bandwidth)" stroke="var(--color-card)" strokeWidth={2} radius={[4, 4, 0, 0]} maxBarSize={24} />
            <ChartLegend content={<ChartLegendContent />} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
