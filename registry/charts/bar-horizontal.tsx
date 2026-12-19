"use client"

import { Bar, BarChart, Cell, LabelList, XAxis, YAxis } from "recharts"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"

const data = [
  { region: "Singapore", requests: 4820 },
  { region: "Frankfurt", requests: 3110 },
  { region: "Virginia", requests: 2640 },
  { region: "Tokyo", requests: 1790 },
  { region: "São Paulo", requests: 920 },
]

const config = { requests: { label: "Requests", color: "var(--chart-muted)" } } satisfies ChartConfig

// The top row is the story, so it alone is cobalt.
export function ChartBarHorizontal() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>13,280 requests</CardTitle>
        <CardDescription>Last hour, most from Singapore</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={config} className="aspect-auto h-48">
          <BarChart data={data} layout="vertical" margin={{ right: 40 }}>
            <XAxis type="number" hide />
            <YAxis dataKey="region" type="category" tickLine={false} axisLine={false} width={76} />
            <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
            <Bar animationDuration={300} animationEasing="ease-out" dataKey="requests" radius={[0, 4, 4, 0]} maxBarSize={20}>
              {data.map((row, index) => (
                <Cell key={row.region} fill={index === 0 ? "var(--chart-1)" : "var(--color-requests)"} />
              ))}
              <LabelList dataKey="requests" position="right" offset={8} fill="var(--color-foreground)" formatter={(value) => Number(value).toLocaleString()} />
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
