"use client"

import { Bar, BarChart, CartesianGrid, Cell, XAxis } from "recharts"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"

const data = [
  { month: "Jan", deploys: 186 },
  { month: "Feb", deploys: 305 },
  { month: "Mar", deploys: 237 },
  { month: "Apr", deploys: 173 },
  { month: "May", deploys: 209 },
  { month: "Jun", deploys: 264 },
]

// Past months are context in grey; the current month is the story in cobalt.
const config = { deploys: { label: "Deploys", color: "var(--chart-muted)" } } satisfies ChartConfig
const current = data.length - 1

export default function ChartBar() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>{data[current].deploys} deploys</CardTitle>
        <CardDescription>June, up 26% from May</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={config} className="aspect-auto h-48">
          <BarChart data={data}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <Bar animationDuration={300} animationEasing="ease-out" dataKey="deploys" radius={[4, 4, 0, 0]} maxBarSize={24}>
              {data.map((row, index) => (
                <Cell key={row.month} fill={index === current ? "var(--chart-1)" : "var(--color-deploys)"} />
              ))}
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
