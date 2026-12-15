import { cn } from "@/lib/utils"

type BarListItem = {
  name: React.ReactNode
  /** Muted line under the name. */
  detail?: React.ReactNode
  value: number
  /** The value as text, with its unit: "$60", "1.2K". Defaults to the number. */
  valueText?: string
}

/** Ranked rows: name, a bar scaled to the largest value, and the value on the right. */
function BarList({ items, highlight, className }: { items: BarListItem[]; highlight?: number; className?: string }) {
  const max = Math.max(...items.map((item) => item.value), 1)

  return (
    <ul data-slot="bar-list" className={cn("flex flex-col gap-3", className)}>
      {items.map((item, index) => (
        <li key={index} data-highlight={index === highlight || undefined} className="group grid grid-cols-[minmax(0,10rem)_1fr_auto] items-center gap-4 text-sm">
          <div className="flex min-w-0 flex-col">
            <span className="truncate font-medium">{item.name}</span>
            {item.detail && <span className="truncate text-xs text-muted-foreground">{item.detail}</span>}
          </div>
          <div aria-hidden className="flex h-1.5 gap-0.5 overflow-hidden">
            <span className="shrink-0 rounded-full bg-chart-muted group-data-highlight:bg-chart-1" style={{ width: `${(item.value / max) * 100}%` }} />
            <span className="flex-1 rounded-full bg-muted" />
          </div>
          <span className="text-right tabular-nums">{item.valueText ?? item.value.toLocaleString()}</span>
        </li>
      ))}
    </ul>
  )
}

export { BarList }
export type { BarListItem }
