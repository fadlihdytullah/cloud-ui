"use client"

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"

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
  { day: "Jun 1", web: 18200, api: 9400 },
  { day: "Jun 2", web: 19800, api: 10100 },
  { day: "Jun 3", web: 17600, api: 11800 },
  { day: "Jun 4", web: 22400, api: 12600 },
  { day: "Jun 5", web: 24100, api: 12200 },
  { day: "Jun 6", web: 21300, api: 14900 },
  { day: "Jun 7", web: 26800, api: 15400 },
]

const compact = new Intl.NumberFormat("en", { notation: "compact" })

const config = {
  web: { label: "Web" },
  api: { label: "API" },
} satisfies ChartConfig

export default function ChartArea() {
  return (
    <Card className="w-full max-w-xl">
      <CardHeader>
        <CardTitle>236,600 requests</CardTitle>
        <CardDescription>Last 7 days</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={config} className="aspect-auto h-56">
          <AreaChart data={data} margin={{ left: 0, right: 8 }}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} />
            <YAxis tickLine={false} axisLine={false} width={36} tickFormatter={(value) => compact.format(value)} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Area animationDuration={300} animationEasing="ease-out" dataKey="web" type="monotone" stroke="var(--color-web)" strokeWidth={2} fill="var(--color-web)" fillOpacity={0.1} />
            <Area animationDuration={300} animationEasing="ease-out" dataKey="api" type="monotone" stroke="var(--color-api)" strokeWidth={2} fill="var(--color-api)" fillOpacity={0.1} />
            <ChartLegend content={<ChartLegendContent />} />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
