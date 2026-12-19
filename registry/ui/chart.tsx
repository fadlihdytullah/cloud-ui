"use client"

import * as React from "react"
import * as Recharts from "recharts"

import { cn } from "@/lib/utils"

/**
 * One entry per series or category. The first key is cobalt, the rest neutral grey: one highlight, the rest context.
 * Set `color` (var(--chart-2) to var(--chart-5)) only when categories must be told apart. `dashed` marks a forecast or estimate.
 * Recharts animates for 1.5 s by default; give every mark animationDuration={300} animationEasing="ease-out".
 */
type ChartConfig = Record<string, { label: string; color?: string; dashed?: boolean }>

const ChartContext = React.createContext<ChartConfig>({})

function ChartContainer({
  config,
  className,
  style,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & { config: ChartConfig; children: React.ReactElement }) {
  // Each key becomes var(--color-<key>) for the marks, like shadcn charts.
  const colors = Object.fromEntries(
    Object.entries(config).map(([key, item], index) => [`--color-${key}`, item.color ?? (index ? "var(--chart-muted)" : "var(--chart-1)")])
  )

  return (
    <ChartContext.Provider value={config}>
      <div
        data-slot="chart"
        style={{ ...colors, ...style }}
        className={cn(
          "aspect-video w-full text-xs tabular-nums",
          "[&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground [&_.recharts-cartesian-grid_line]:stroke-border",
          "[&_.recharts-curve.recharts-tooltip-cursor]:stroke-border [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-hover",
          "[&_.recharts-reference-line_line]:stroke-muted-foreground [&_.recharts-reference-line_text]:fill-muted-foreground",
          "[&_.recharts-active-dot_.recharts-dot]:stroke-card [&_.recharts-layer]:outline-none [&_.recharts-sector]:outline-none [&_.recharts-surface:focus-visible]:rounded-sm [&_.recharts-surface:focus-visible]:outline-2 [&_.recharts-surface:focus-visible]:outline-offset-2 [&_.recharts-surface:focus-visible]:outline-ring",
          className
        )}
        {...props}
      >
        <Recharts.ResponsiveContainer>{children}</Recharts.ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  )
}

type ChartItem = {
  dataKey?: unknown
  name?: unknown
  value?: unknown
  color?: string
  payload?: { fill?: string }
}

// Series charts name items by dataKey, pies by the category (name or value).
function keyOf(item: ChartItem, config: ChartConfig) {
  return [item.name, item.value, item.dataKey].map(String).find((key) => key in config) ?? String(item.name ?? item.dataKey)
}

function useItem(item: ChartItem) {
  const config = React.useContext(ChartContext)
  const key = keyOf(item, config)
  return { label: config[key]?.label ?? key, color: item.color ?? item.payload?.fill, dashed: config[key]?.dashed }
}

// A short stroke in the series colour; dashed for a forecast. Text next to it stays in text colours.
function Key({ color, dashed }: { color?: string; dashed?: boolean }) {
  return dashed ? (
    <span aria-hidden className="w-2.5 shrink-0 border-t-2 border-dashed" style={{ borderColor: color }} />
  ) : (
    <span aria-hidden className="h-0.5 w-2.5 shrink-0 rounded-full" style={{ background: color }} />
  )
}

function TooltipRow({ item, formatValue }: { item: ChartItem; formatValue: (value: number) => string }) {
  const { label, color, dashed } = useItem(item)
  return (
    <div className="flex items-center gap-2">
      <Key color={color} dashed={dashed} />
      <span className="flex-1 text-muted-foreground">{label}</span>
      <span className="font-medium text-popover-foreground">{formatValue(Number(item.value))}</span>
    </div>
  )
}

/** Pass as `<ChartTooltip content={<ChartTooltipContent />} />`. Values lead, names follow. */
function ChartTooltipContent({
  active,
  payload,
  label,
  hideLabel,
  formatValue = (value) => value.toLocaleString(),
  className,
}: {
  active?: boolean
  payload?: readonly ChartItem[]
  label?: React.ReactNode
  hideLabel?: boolean
  formatValue?: (value: number) => string
  className?: string
}) {
  if (!active || !payload?.length) return null

  return (
    <div
      data-slot="chart-tooltip"
      className={cn(
        "flex min-w-36 flex-col gap-1.5 rounded-md border bg-popover px-2.5 py-2 text-xs text-popover-foreground tabular-nums shadow-lg",
        className
      )}
    >
      {!hideLabel && label != null && <div className="font-medium">{label}</div>}
      {payload.map((item) => (
        <TooltipRow key={String(item.dataKey ?? item.name)} item={item} formatValue={formatValue} />
      ))}
    </div>
  )
}

function LegendItem({ item }: { item: ChartItem }) {
  const { label, color, dashed } = useItem(item)
  return (
    <span className="flex items-center gap-1.5">
      <Key color={color} dashed={dashed} />
      {label}
    </span>
  )
}

/** Pass as `<ChartLegend content={<ChartLegendContent />} />`. */
function ChartLegendContent({ payload, className }: { payload?: readonly ChartItem[]; className?: string }) {
  const config = React.useContext(ChartContext)
  if (!payload?.length) return null
  // Recharts sorts the legend by name; keep the config order instead.
  const keys = Object.keys(config)
  const items = [...payload].sort((a, b) => keys.indexOf(keyOf(a, config)) - keys.indexOf(keyOf(b, config)))

  return (
    <div
      data-slot="chart-legend"
      className={cn("flex flex-wrap items-center justify-center gap-x-4 gap-y-1 pt-3 text-xs text-muted-foreground", className)}
    >
      {items.map((item) => (
        <LegendItem key={keyOf(item, config)} item={item} />
      ))}
    </div>
  )
}

const ChartTooltip = Recharts.Tooltip
const ChartLegend = Recharts.Legend

export { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent }
export type { ChartConfig }
