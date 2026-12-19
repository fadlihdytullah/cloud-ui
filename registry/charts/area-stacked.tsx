"use client"

import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"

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
  { month: "Jan", web: 186, api: 80 },
  { month: "Feb", web: 305, api: 200 },
  { month: "Mar", web: 237, api: 120 },
  { month: "Apr", web: 173, api: 190 },
  { month: "May", web: 209, api: 130 },
  { month: "Jun", web: 264, api: 140 },
]

const config = {
  web: { label: "Web" },
  api: { label: "API" },
} satisfies ChartConfig

export function ChartAreaStacked() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>2.2 TB served</CardTitle>
        <CardDescription>January to June, web and API</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={config} className="aspect-auto h-48">
          <AreaChart data={data} margin={{ left: 4, right: 4 }}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} interval="preserveStartEnd" />
            <ChartTooltip content={<ChartTooltipContent formatValue={(value) => `${value} GB`} />} />
            <Area animationDuration={300} animationEasing="ease-out" dataKey="api" stackId="a" type="monotone" stroke="var(--color-api)" strokeWidth={2} fill="var(--color-api)" fillOpacity={0.1} />
            <Area animationDuration={300} animationEasing="ease-out" dataKey="web" stackId="a" type="monotone" stroke="var(--color-web)" strokeWidth={2} fill="var(--color-web)" fillOpacity={0.1} />
            <ChartLegend content={<ChartLegendContent />} />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
