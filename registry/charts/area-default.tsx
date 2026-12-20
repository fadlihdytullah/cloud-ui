"use client"

import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"

const data = [
  { day: "Mon", requests: 18200 },
  { day: "Tue", requests: 19800 },
  { day: "Wed", requests: 17600 },
  { day: "Thu", requests: 22400 },
  { day: "Fri", requests: 24100 },
  { day: "Sat", requests: 15300 },
  { day: "Sun", requests: 14100 },
]

const config = { requests: { label: "Requests" } } satisfies ChartConfig

export function ChartAreaDefault() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>131,500 requests</CardTitle>
        <CardDescription>This week, up 6% from last week</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={config} className="aspect-auto h-48">
          <AreaChart data={data} margin={{ left: 4, right: 4 }}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} interval="preserveStartEnd" />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Area animationDuration={300} animationEasing="ease-out" dataKey="requests" type="monotone" stroke="var(--color-requests)" strokeWidth={2} fill="var(--color-requests)" fillOpacity={0.1} />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
