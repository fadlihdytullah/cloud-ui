"use client"

import { useState } from "react"

import { Calendar } from "@/components/ui/calendar"

export default function CalendarSingle() {
  const [date, setDate] = useState<Date | undefined>(new Date(2026, 11, 18))
  return <Calendar mode="single" selected={date} onSelect={setDate} className="rounded-lg border p-3" />
}
