import type { ComponentDoc } from "../types"
import CalendarSingle from "./basic"
import CalendarDisabled from "./disabled"
import CalendarMonths from "./months"
import CalendarRange from "./range"

export const calendar: ComponentDoc = {
  usage: "<Calendar mode=\"single\" selected={date} onSelect={setDate} />",
  examples: [
    { slug: "basic", title: "Calendar", Component: CalendarSingle },
    {
      slug: "range",
      title: "Range",
      description: "`resetOnSelect` makes a click on a finished range start a new one.",
      Component: CalendarRange,
    },
    {
      slug: "disabled",
      title: "Disabled days",
      description: "Past days and weekends can't be picked: `disabled={[{ before: today }, { dayOfWeek: [0, 6] }]}`.",
      Component: CalendarDisabled,
    },
    { slug: "months", title: "Two months", description: "`numberOfMonths={2}` for ranges that cross a month.", Component: CalendarMonths },
  ],
  api: [
    {
      name: "Calendar",
      base: "https://daypicker.dev/api/type-aliases/DayPickerProps",
      rows: [
        ["mode", "\"single\" | \"multiple\" | \"range\"", "", "What can be selected."],
        ["selected", "Date | Date[] | DateRange", "", "The chosen value."],
        ["onSelect", "(value) => void", "", "Called with the new value."],
        ["disabled", "Matcher | Matcher[]", "", "Days that can't be picked, such as `{ before: today }` or `{ dayOfWeek: [0, 6] }`."],
        ["numberOfMonths", "number", "1", "Months shown side by side."],
        ["resetOnSelect", "boolean", "false", "Range mode: a click on a finished range starts a new one."],
        ["autoFocus", "boolean", "false", "Focuses the selected day, or today, on mount. DatePicker sets it."],
        ["showOutsideDays", "boolean", "true, false with 2+ months", "Shows the days of the next and previous month."],
        ["…", "DayPicker props", "", "All other react-day-picker props, such as `defaultMonth`, `labels` and `locale`."],
      ],
    },
  ],
  dos: [
    "Use DatePicker for a form field; use Calendar when the month is always on screen.",
    "Disable days that can't be chosen instead of rejecting them later.",
  ],
  donts: ["Don't use it to type a birth date; a text field is faster."],
  accessibility: [
    "Days are buttons in a grid; Tab reaches the selected day (or today), arrow keys move between days, Page Up and Page Down change month.",
    "Today is marked by weight and a dot, not colour alone, and is announced as \"Today\".",
  ],
}
