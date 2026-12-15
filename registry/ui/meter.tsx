"use client"

import { Meter as MeterPrimitive } from "@base-ui/react/meter"
import { TriangleAlertIcon } from "lucide-react"

import { cn } from "@/lib/utils"

type MeterProps = {
  label: React.ReactNode
  value: number
  max?: number
  /** Share of max (0–1) where the bar turns amber. At max it turns red. */
  warnAt?: number
  /** Text on the right, such as "62 GB of 100 GB". Defaults to the percentage. A string, so server pages can pass it. */
  valueText?: string
  className?: string
}

/** A quota or usage bar. Amber near the limit, red at it, with an icon so colour is never the only signal. */
function Meter({ label, value, max = 100, warnAt = 0.8, valueText, className }: MeterProps) {
  const ratio = value / max
  const level = ratio >= 1 ? "full" : ratio >= warnAt ? "warning" : "normal"
  const text = valueText ?? `${Math.round(ratio * 100)}%`

  return (
    <MeterPrimitive.Root
      data-slot="meter"
      data-level={level}
      value={Math.min(value, max)}
      max={max}
      getAriaValueText={() => text}
      className={cn("group flex w-full flex-col gap-1.5", className)}
    >
      <div className="flex items-center justify-between gap-3 text-sm">
        <MeterPrimitive.Label className="font-medium">{label}</MeterPrimitive.Label>
        <span className="flex items-center gap-1.5 text-muted-foreground tabular-nums">
          {level !== "normal" && (
            <TriangleAlertIcon aria-hidden className="size-3.5 text-warning group-data-[level=full]:text-destructive" />
          )}
          {text}
        </span>
      </div>
      {/* Used and left are two pieces with a 2px gap between them. */}
      <MeterPrimitive.Track className="flex h-1.5 gap-0.5 overflow-hidden">
        <MeterPrimitive.Indicator className="shrink-0 rounded-full bg-solid group-data-[level=full]:bg-destructive group-data-[level=warning]:bg-warning" />
        <span aria-hidden className="flex-1 rounded-full bg-muted group-data-[level=full]:hidden" />
      </MeterPrimitive.Track>
    </MeterPrimitive.Root>
  )
}

export { Meter }
export type { MeterProps }
