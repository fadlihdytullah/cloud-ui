"use client"

import { CartesianGrid, Line, LineChart, ReferenceLine, XAxis, YAxis } from "recharts"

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
  { hour: "09:00", p50: 112, p95: 248 },
  { hour: "10:00", p50: 118, p95: 262 },
  { hour: "11:00", p50: 109, p95: 305 },
  { hour: "12:00", p50: 131, p95: 341 },
  { hour: "13:00", p50: 124, p95: 296 },
  { hour: "14:00", p50: 115, p95: 271 },
]

const config = {
  p95: { label: "95th percentile" },
  p50: { label: "Median" },
} satisfies ChartConfig

export function ChartLineReference() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Over target for 2 hours</CardTitle>
        <CardDescription>Response time today, target 300 ms</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={config} className="aspect-auto h-48">
          <LineChart data={data} margin={{ left: 0, right: 16 }}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="hour" tickLine={false} axisLine={false} tickMargin={8} interval="preserveStartEnd" />
            <YAxis tickLine={false} axisLine={false} width={32} />
            <ReferenceLine y={300} strokeDasharray="6 4" strokeWidth={1.5} label={{ value: "Target 300", position: "insideBottomLeft" }} />
            <ChartTooltip content={<ChartTooltipContent formatValue={(value) => `${value} ms`} />} />
            <Line animationDuration={300} animationEasing="ease-out" dataKey="p50" type="monotone" stroke="var(--color-p50)" strokeWidth={2} dot={false} />
            <Line animationDuration={300} animationEasing="ease-out" dataKey="p95" type="monotone" stroke="var(--color-p95)" strokeWidth={2} dot={false} />
            <ChartLegend content={<ChartLegendContent />} />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
