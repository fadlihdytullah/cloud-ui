import { cn } from "@/lib/utils"

/** A tiny trend line for stat cards. Give it an aria-label that says the trend in words. */
function Sparkline({ data, className, ...props }: { data: number[] } & React.ComponentProps<"svg">) {
  const min = Math.min(...data)
  const span = Math.max(...data) - min || 1
  const points = data
    .map((value, index) => `${(index / Math.max(data.length - 1, 1)) * 100},${29 - ((value - min) / span) * 28}`)
    .join(" ")

  return (
    <svg
      data-slot="sparkline"
      viewBox="0 0 100 30"
      preserveAspectRatio="none"
      role="img"
      className={cn("h-8 w-24 overflow-visible text-chart-muted", className)}
      {...props}
    >
      <polygon points={`0,30 ${points} 100,30`} className="fill-current opacity-10" />
      <polyline
        points={points}
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

export { Sparkline }
