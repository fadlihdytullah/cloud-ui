"use client"

import { useState } from "react"
import type { DateRange } from "react-day-picker"

import { Calendar } from "@/components/ui/calendar"

export default function CalendarMonths() {
  const [range, setRange] = useState<DateRange | undefined>({ from: new Date(2026, 11, 28), to: new Date(2027, 0, 3) })
  return (
    <Calendar
      mode="range"
      resetOnSelect
      numberOfMonths={2}
      selected={range}
      onSelect={setRange}
      defaultMonth={new Date(2026, 11, 1)}
      className="rounded-lg border p-3"
    />
  )
}
