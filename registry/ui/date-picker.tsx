"use client"

import { useState } from "react"
import { Field as FieldPrimitive } from "@base-ui/react/field"
import { CalendarIcon } from "lucide-react"
import type { DateRange } from "react-day-picker"

import { cn } from "@/lib/utils"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

const formatter = (locale?: string) => new Intl.DateTimeFormat(locale, { year: "numeric", month: "short", day: "numeric" })

/** Local calendar date as `YYYY-MM-DD`, the value a form submits. */
const isoDate = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`

type PickerProps = {
  id?: string
  /** Submits the date as `YYYY-MM-DD`; the range picker submits `name[from]` and `name[to]`. */
  name?: string
  placeholder?: string
  /** BCP 47 tag for the shown date, such as "id-ID". Defaults to the browser's. */
  locale?: string
  disabled?: boolean
  className?: string
  "aria-label"?: string
  "aria-labelledby"?: string
  "aria-describedby"?: string
  "aria-invalid"?: boolean | "true" | "false"
}

type TriggerProps = Omit<PickerProps, "placeholder" | "locale" | "name"> & { text: string; empty: boolean; value: string }

function Trigger({ id, text, empty, value, disabled, className, ...aria }: TriggerProps) {
  return (
    <FieldPrimitive.Control
      id={id}
      value={value}
      disabled={disabled}
      aria-invalid={aria["aria-invalid"]}
      aria-describedby={aria["aria-describedby"]}
      className={cn(
        "flex h-(--control-h) w-56 cursor-pointer items-center gap-2 rounded-md border border-input bg-background px-2 text-left text-sm transition-colors duration-150 outline-none select-none hover:bg-hover hover:duration-0 focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive data-popup-open:bg-pressed disabled:cursor-not-allowed disabled:opacity-50 max-md:pointer-coarse:h-10",
        className
      )}
      render={({ "aria-labelledby": labelId, ...props }) => {
        const valueId = `${props.id}-value`
        const nameId = `${props.id}-name`
        // The accessible name is the label followed by the shown value, such as "Period Dec 10 – 16, 2026".
        const label = aria["aria-labelledby"] ?? (aria["aria-label"] ? nameId : labelId)
        return (
          <PopoverTrigger {...props} data-slot="date-picker-trigger" aria-labelledby={label ? `${label} ${valueId}` : undefined}>
            <CalendarIcon aria-hidden className="size-3.5 shrink-0 text-muted-foreground" />
            <span id={valueId} className={cn("truncate", empty && "text-muted-foreground")}>
              {text}
            </span>
            {aria["aria-label"] && !aria["aria-labelledby"] && (
              <span id={nameId} hidden>
                {aria["aria-label"]}
              </span>
            )}
          </PopoverTrigger>
        )
      }}
    />
  )
}

function DatePicker({
  value,
  onValueChange,
  placeholder = "Pick a date",
  locale,
  name,
  ...props
}: PickerProps & { value?: Date; onValueChange?: (value: Date | undefined) => void }) {
  const [open, setOpen] = useState(false)
  const iso = value ? isoDate(value) : ""
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <Trigger text={value ? formatter(locale).format(value) : placeholder} empty={!value} value={iso} {...props} />
      {name && <input type="hidden" name={name} value={iso} />}
      <PopoverContent aria-label="Choose date" initialFocus={false} className="w-auto">
        <Calendar
          mode="single"
          autoFocus
          selected={value}
          defaultMonth={value}
          onSelect={(date) => {
            onValueChange?.(date)
            setOpen(false)
          }}
        />
      </PopoverContent>
    </Popover>
  )
}

function DateRangePicker({
  value,
  onValueChange,
  placeholder = "Pick a date range",
  locale,
  name,
  ...props
}: PickerProps & { value?: DateRange; onValueChange?: (value: DateRange | undefined) => void }) {
  const [open, setOpen] = useState(false)
  // formatRange collapses shared parts ("Dec 10 – 16, 2026") and shows one date while the end is missing or the same day.
  const text = value?.from ? formatter(locale).formatRange(value.from, value.to ?? value.from) : placeholder
  const interval = value?.from && value.to ? `${isoDate(value.from)}/${isoDate(value.to)}` : ""
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <Trigger text={text} empty={!value?.from} value={interval} {...props} className={cn("w-64", props.className)} />
      {name && (
        <>
          <input type="hidden" name={`${name}[from]`} value={value?.from ? isoDate(value.from) : ""} />
          <input type="hidden" name={`${name}[to]`} value={value?.to ? isoDate(value.to) : ""} />
        </>
      )}
      <PopoverContent aria-label="Choose dates" initialFocus={false} className="max-h-(--available-height) w-auto overflow-y-auto">
        <Calendar
          mode="range"
          autoFocus
          numberOfMonths={2}
          // A click on a finished range starts a new one instead of moving its end.
          resetOnSelect
          selected={value}
          defaultMonth={value?.from}
          onSelect={(range) => {
            onValueChange?.(range)
            if (range?.from && range.to) setOpen(false)
          }}
        />
      </PopoverContent>
    </Popover>
  )
}

export { DatePicker, DateRangePicker }
