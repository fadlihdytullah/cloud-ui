"use client"

import { DayButton, DayPicker, type DayButtonProps, type DayPickerProps } from "react-day-picker"
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

const nav = buttonVariants({ variant: "ghost", size: "icon-sm" })

// Sentence-case replacements for react-day-picker's title-case defaults.
const labels: DayPickerProps["labels"] = {
  labelDayButton: (date, { today, selected }, options) =>
    [today && "Today", new Intl.DateTimeFormat(options?.locale?.code ?? "en-US", { dateStyle: "full", timeZone: options?.timeZone }).format(date), selected && "selected"]
      .filter(Boolean)
      .join(", "),
  labelPrevious: () => "Go to previous month",
  labelNext: () => "Go to next month",
  labelMonthDropdown: () => "Choose month",
  labelYearDropdown: () => "Choose year",
  labelWeekNumberHeader: () => "Week number",
}

function Chevron({ orientation, className }: { orientation?: string; className?: string }) {
  return orientation === "left" ? (
    <ChevronLeftIcon aria-hidden className={className} />
  ) : (
    <ChevronRightIcon aria-hidden className={className} />
  )
}

// Exposes the selection shape to CSS, so a lone range start or a one-day range stays a full circle.
function Day({ modifiers: m, ...props }: DayButtonProps) {
  return (
    <DayButton
      modifiers={m}
      data-today={m.today || undefined}
      data-selected-single={(m.selected && !m.range_start && !m.range_end && !m.range_middle) || undefined}
      data-range-start={m.range_start || undefined}
      data-range-end={m.range_end || undefined}
      data-range-middle={m.range_middle || undefined}
      {...props}
    />
  )
}

function Calendar({ className, classNames, showOutsideDays, labels: labelsProp, components, ...props }: DayPickerProps) {
  return (
    <DayPicker
      data-slot="calendar"
      // Side-by-side months would show the same day twice, once as an outside day.
      showOutsideDays={showOutsideDays ?? (props.numberOfMonths ?? 1) < 2}
      className={cn("w-fit", className)}
      classNames={{
        months: "relative flex flex-col gap-4 sm:flex-row",
        month: "flex flex-col gap-2",
        month_caption: "flex h-6 items-center justify-center text-sm font-medium",
        nav: "absolute inset-x-0 top-0 flex items-center justify-between",
        button_previous: nav,
        button_next: nav,
        month_grid: "border-separate border-spacing-0",
        weekday: "size-8 text-center text-xs font-normal text-muted-foreground",
        day: "p-0 text-center text-sm",
        day_button: cn(
          "relative inline-grid size-8 cursor-pointer place-items-center rounded-md tabular-nums transition-colors duration-150 hover:bg-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
          "data-today:font-semibold data-today:after:absolute data-today:after:bottom-1 data-today:after:left-1/2 data-today:after:size-1 data-today:after:-translate-x-1/2 data-today:after:rounded-full data-today:after:bg-current data-today:after:opacity-50",
          "data-selected-single:bg-solid data-selected-single:text-solid-foreground data-selected-single:hover:bg-solid",
          "data-range-start:bg-solid data-range-start:text-solid-foreground data-range-start:hover:bg-solid",
          "data-range-end:bg-solid data-range-end:text-solid-foreground data-range-end:hover:bg-solid",
          "data-range-middle:rounded-none data-range-middle:hover:bg-transparent"
        ),
        // The band sits on the cell, behind the round end caps.
        range_start: "rounded-l-md bg-pressed",
        range_end: "rounded-r-md bg-pressed",
        range_middle: "bg-pressed",
        outside: "text-muted-foreground/50",
        disabled: "pointer-events-none opacity-40",
        hidden: "invisible",
        ...classNames,
      }}
      labels={{ ...labels, ...labelsProp }}
      components={{ Chevron, DayButton: Day, ...components }}
      {...props}
    />
  )
}

export { Calendar }
