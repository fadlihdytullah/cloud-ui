"use client"

import { useState } from "react"
import { Bar, BarChart, Cell, LabelList, XAxis } from "recharts"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, type ChartConfig } from "@/components/ui/chart"

const data = [
  { day: "Nov 16", tokens: 0.4 },
  { day: "Nov 17", tokens: 2.1 },
  { day: "Nov 18", tokens: 3.9 },
  { day: "Nov 19", tokens: 5.6 },
  { day: "Nov 20", tokens: 7.2 },
  { day: "Nov 21", tokens: 8.4 },
  { day: "Nov 22", tokens: 9.8 },
  { day: "Nov 23", tokens: 11 },
  { day: "Nov 24", tokens: 10.6 },
  { day: "Nov 25", tokens: 8.1 },
  { day: "Nov 26", tokens: 3.2 },
  { day: "Nov 27", tokens: 2.6 },
  { day: "Nov 28", tokens: 2.4 },
  { day: "Nov 29", tokens: 2.9 },
]

const config = { tokens: { label: "Tokens", color: "var(--chart-muted)" } } satisfies ChartConfig
const peak = data.reduce((best, row, index) => (row.tokens > data[best].tokens ? index : best), 0)

// Neutral bars; the peak, or the hovered bar, turns cobalt and shows its value.
export function ChartBarHighlight() {
  const [active, setActive] = useState(peak)

  return (
    <Card>
      <CardHeader>
        <CardTitle>{data[active].tokens}B tokens</CardTitle>
        <CardDescription>{data[active].day}{active === peak && ", the busiest day"}</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={config} className="aspect-auto h-48">
          <BarChart data={data} margin={{ top: 20 }} onMouseLeave={() => setActive(peak)}>
            <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} interval="preserveStartEnd" ticks={[data[0].day, data.at(-1)!.day]} />
            <Bar animationDuration={300} animationEasing="ease-out" dataKey="tokens" radius={[4, 4, 0, 0]} maxBarSize={24} onMouseEnter={(_, index) => setActive(index)}>
              {data.map((row, index) => (
                <Cell key={row.day} fill={index === active ? "var(--chart-1)" : "var(--color-tokens)"} />
              ))}
              <LabelList
                dataKey="tokens"
                position="top"
                offset={6}
                fill="var(--color-foreground)" className="font-medium"
                formatter={(value) => (value === data[active].tokens ? `${value}B` : "")}
              />
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
