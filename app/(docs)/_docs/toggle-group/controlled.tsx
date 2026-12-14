"use client"

import { useState } from "react"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

const totals: Record<string, string> = { "24h": "41,280", "7d": "286,904", "30d": "1.2M" }

export default function ToggleGroupControlled() {
  const [period, setPeriod] = useState(["7d"])
  return (
    <div className="flex flex-col items-center gap-3">
      <ToggleGroup aria-label="Period" value={period} onValueChange={(next) => next.length && setPeriod(next)}>
        <ToggleGroupItem value="24h">24 hours</ToggleGroupItem>
        <ToggleGroupItem value="7d">7 days</ToggleGroupItem>
        <ToggleGroupItem value="30d">30 days</ToggleGroupItem>
      </ToggleGroup>
      <p className="text-sm">
        <span className="font-semibold tabular-nums">{totals[period[0]]}</span> requests
      </p>
    </div>
  )
}
