"use client"

import { useState } from "react"
import type { DateRange } from "react-day-picker"

import { DatePicker, DateRangePicker } from "@/components/ui/date-picker"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"

export default function DatePickerField() {
  const [date, setDate] = useState<Date>()
  const [range, setRange] = useState<DateRange | undefined>({ from: new Date(2026, 11, 10) })
  return (
    <div className="grid w-full max-w-sm gap-4">
      <Field>
        <FieldLabel>Invoice date</FieldLabel>
        <DatePicker name="invoice_date" value={date} onValueChange={setDate} className="w-full" />
        <FieldDescription>Shown on the invoice and used for the due date.</FieldDescription>
      </Field>
      <Field invalid={!range?.to}>
        <FieldLabel>Promotion period</FieldLabel>
        <DateRangePicker name="period" value={range} onValueChange={setRange} className="w-full" />
        <FieldError match={!range?.to}>Pick an end date.</FieldError>
      </Field>
    </div>
  )
}
