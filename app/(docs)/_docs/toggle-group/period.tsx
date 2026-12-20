"use client"

import { useState } from "react"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export default function ToggleGroupPeriod() {
  const [period, setPeriod] = useState(["30d"])
  return (
    // A period is always set: ignore the click that would unpress the last item.
    <ToggleGroup aria-label="Period" value={period} onValueChange={(next) => next.length && setPeriod(next)}>
      <ToggleGroupItem value="7d">7 days</ToggleGroupItem>
      <ToggleGroupItem value="30d">30 days</ToggleGroupItem>
      <ToggleGroupItem value="90d">90 days</ToggleGroupItem>
    </ToggleGroup>
  )
}
