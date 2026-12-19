"use client"

import { useId } from "react"
import { Area, ComposedChart, Line, ReferenceDot, ReferenceLine, XAxis, YAxis } from "recharts"
import { TriangleAlertIcon } from "lucide-react"

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"

// Share of the monthly limit used so far, one value per day since the period started.
const used = [0, 2, 9, 15, 17, 20, 24, 27, 30, 31, 35, 38, 41, 44, 46, 51, 55, 60, 66, 73, 79, 86]
const days = 31
const start = new Date(2026, 10, 25)
const limit = 100

const label = (index: number) => new Date(start.getTime() + index * 86_400_000).toLocaleDateString("en", { month: "short", day: "numeric" })

const today = used.length - 1
const pace = used[today] / today
const end = Math.round(used[today] + pace * (days - 1 - today))
const hitsLimit = Math.ceil(today + (limit - used[today]) / pace)

// Actual values up to today, then a straight forecast at the current pace. Both meet at today.
const data = Array.from({ length: days }, (_, index) => ({
  day: label(index),
  usage: index <= today ? used[index] : undefined,
  forecast: index >= today ? Math.round(used[today] + pace * (index - today)) : undefined,
}))

const config = {
  usage: { label: "Usage" },
  forecast: { label: "Forecast", color: end > limit ? "var(--color-warning)" : "var(--chart-muted)", dashed: true },
} satisfies ChartConfig

export function ChartUsageForecast() {
  const hatch = useId()

  return (
    <Card>
      <CardHeader>
        <CardTitle>Monthly {used[today]}% used</CardTitle>
        <CardDescription className="flex flex-wrap items-center gap-x-1.5">
          Renews {label(days - 1)}
          {hitsLimit < days && (
            <>
              <span aria-hidden>·</span>
              <span className="flex items-center gap-1 text-foreground">
                <TriangleAlertIcon aria-hidden className="size-3.5 text-warning" />
                On pace to hit the limit {label(hitsLimit)}
              </span>
            </>
          )}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={config} className="aspect-auto h-56">
          <ComposedChart data={data} margin={{ top: 20, left: 4, right: 28 }}>
            <defs>
              <pattern id={hatch} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <line y2="6" stroke="var(--color-forecast)" strokeOpacity={0.35} />
              </pattern>
            </defs>
            <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} ticks={[data[0].day, data[today].day, data.at(-1)!.day]} />
            <YAxis tickLine={false} axisLine={false} width={44} ticks={[0, 50, 100, 150]} domain={[0, 150]} tickFormatter={(value) => `${value}%`} />
            <ReferenceLine y={limit} strokeDasharray="6 4" strokeWidth={1.5} />
            <ChartTooltip content={<ChartTooltipContent formatValue={(value) => `${value}%`} />} />
            <Area animationDuration={300} animationEasing="ease-out" dataKey="usage" type="linear" stroke="var(--color-usage)" strokeWidth={2} fill="var(--color-usage)" fillOpacity={0.1} connectNulls={false} />
            <Area animationDuration={300} animationEasing="ease-out" dataKey="forecast" type="linear" stroke="none" fill={`url(#${hatch})`} tooltipType="none" legendType="none" />
            <Line animationDuration={300} animationEasing="ease-out" dataKey="forecast" type="linear" stroke="var(--color-forecast)" strokeWidth={2} strokeDasharray="4 3" dot={false} />
            <ReferenceDot x={data[today].day} y={used[today]} r={4} fill="var(--color-usage)" stroke="var(--color-card)" strokeWidth={2} />
            <ReferenceDot
              x={data.at(-1)!.day}
              y={end}
              r={4}
              fill="var(--color-forecast)"
              stroke="var(--color-card)"
              strokeWidth={2}
              label={{ value: `${end}%`, position: "top", offset: 8, className: "fill-foreground font-medium" }}
            />
          </ComposedChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-wrap justify-between gap-3 text-xs text-muted-foreground">
        <span>
          Averaging <span className="font-medium text-foreground">{pace.toFixed(1)}%</span> a day
        </span>
        <span className="flex items-center gap-4">
          <span className="flex items-center gap-1.5"><span aria-hidden className="h-0.5 w-3 rounded-full bg-chart-1" />Usage</span>
          <span className="flex items-center gap-1.5"><span aria-hidden className="h-0.5 w-3 rounded-full" style={{ background: config.forecast.color }} />Forecast</span>
          <span className="flex items-center gap-1.5"><span aria-hidden className="w-3 border-t-[1.5px] border-dashed border-muted-foreground" />Monthly limit</span>
        </span>
      </CardFooter>
    </Card>
  )
}
