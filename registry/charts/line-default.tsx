"use client"

import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"

const data = [
  { hour: "09:00", ms: 112 },
  { hour: "10:00", ms: 118 },
  { hour: "11:00", ms: 109 },
  { hour: "12:00", ms: 131 },
  { hour: "13:00", ms: 124 },
  { hour: "14:00", ms: 115 },
  { hour: "15:00", ms: 108 },
]

const config = { ms: { label: "Median" } } satisfies ChartConfig

export function ChartLineDefault() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>108 ms median</CardTitle>
        <CardDescription>Response time today</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={config} className="aspect-auto h-48">
          <LineChart data={data} margin={{ left: 0, right: 16 }}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="hour" tickLine={false} axisLine={false} tickMargin={8} interval="preserveStartEnd" />
            <YAxis tickLine={false} axisLine={false} width={32} domain={[0, "auto"]} />
            <ChartTooltip content={<ChartTooltipContent formatValue={(value) => `${value} ms`} />} />
            <Line animationDuration={300} animationEasing="ease-out" dataKey="ms" type="monotone" stroke="var(--color-ms)" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
