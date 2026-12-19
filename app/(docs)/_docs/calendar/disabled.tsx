"use client"

import { useState } from "react"

import { Calendar } from "@/components/ui/calendar"

export default function CalendarDisabled() {
  const [today] = useState(() => new Date())
  const [date, setDate] = useState<Date>()
  return (
    <Calendar
      mode="single"
      selected={date}
      onSelect={setDate}
      defaultMonth={today}
      disabled={[{ before: today }, { dayOfWeek: [0, 6] }]}
      className="rounded-lg border p-3"
    />
  )
}
