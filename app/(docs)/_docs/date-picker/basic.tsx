"use client"

import { useState } from "react"
import type { DateRange } from "react-day-picker"

import { DatePicker, DateRangePicker } from "@/components/ui/date-picker"

export default function DatePickerBasic() {
  const [date, setDate] = useState<Date>()
  const [range, setRange] = useState<DateRange>()
  return (
    <div className="flex flex-wrap items-center gap-3">
      <DatePicker aria-label="Start date" value={date} onValueChange={setDate} />
      <DateRangePicker aria-label="Coupon period" value={range} onValueChange={setRange} />
    </div>
  )
}
