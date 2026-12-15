"use client"

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

type TrackerItem = {
  status: "ok" | "warning" | "error" | "empty"
  /** Shown on hover, such as "200 · GET /api/deploys · 1h ago". */
  label: string
}

const words = { ok: "ok", warning: "slow", error: "failed", empty: "no data" }

/** A strip of small bars, one per request, check or day. Hover a bar for its detail. */
function Tracker({ items, label, className }: { items: TrackerItem[]; label: string; className?: string }) {
  const counts = Object.entries(words)
    .map(([status, word]) => [items.filter((item) => item.status === status).length, word] as const)
    .filter(([count]) => count)
    .map(([count, word]) => `${count} ${word}`)
    .join(", ")

  return (
    <div data-slot="tracker" role="img" aria-label={`${label}: ${counts}`} className={cn("flex h-8 w-full gap-0.5", className)}>
      {items.map((item, index) => (
        <Tooltip key={index}>
          <TooltipTrigger
            render={<span aria-hidden />}
            data-status={item.status}
            className="h-full min-w-0.5 flex-1 rounded-[2px] bg-chart-muted transition-opacity duration-150 hover:opacity-70 data-[status=empty]:bg-muted data-[status=error]:bg-destructive data-[status=warning]:bg-warning"
          />
          <TooltipContent>{item.label}</TooltipContent>
        </Tooltip>
      ))}
    </div>
  )
}

export { Tracker }
export type { TrackerItem }
