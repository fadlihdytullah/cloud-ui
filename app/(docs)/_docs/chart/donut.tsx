"use client"

import { Label, Pie, PieChart } from "recharts"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

const config = {
  compute: { label: "Compute" },
  storage: { label: "Storage", color: "var(--chart-2)" },
  bandwidth: { label: "Bandwidth", color: "var(--chart-3)" },
} satisfies ChartConfig

const data = [
  { item: "compute", cost: 412, fill: "var(--color-compute)" },
  { item: "storage", cost: 186, fill: "var(--color-storage)" },
  { item: "bandwidth", cost: 94, fill: "var(--color-bandwidth)" },
]

const total = data.reduce((sum, row) => sum + row.cost, 0)

export default function ChartDonut() {
  return (
    <Card className="w-full max-w-xs">
      <CardHeader>
        <CardTitle>Spend by product</CardTitle>
        <CardDescription>This month</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={config} className="aspect-auto h-60">
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent hideLabel formatValue={(value) => `$${value}`} />} />
            <Pie data={data} dataKey="cost" nameKey="item" innerRadius="62%" paddingAngle={2} cornerRadius={4} stroke="none">
              <Label
                position="center"
                content={({ viewBox }) =>
                  viewBox && "cx" in viewBox ? (
                    <text x={viewBox.cx} y={viewBox.cy} textAnchor="middle" dominantBaseline="middle">
                      <tspan x={viewBox.cx} className="fill-foreground text-xl font-semibold">${total}</tspan>
                      <tspan x={viewBox.cx} dy={20} className="fill-muted-foreground">Total</tspan>
                    </text>
                  ) : null
                }
              />
            </Pie>
            <ChartLegend content={<ChartLegendContent />} />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
