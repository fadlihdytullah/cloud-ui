import type { ComponentDoc } from "../types"
import DatePickerBasic from "./basic"
import DatePickerField from "./field"

export const datePicker: ComponentDoc = {
  usage: "<DatePicker aria-label=\"Start date\" value={date} onValueChange={setDate} />\n<DateRangePicker aria-label=\"Period\" value={range} onValueChange={setRange} />",
  examples: [
    { slug: "basic", title: "Date picker", Component: DatePickerBasic },
    {
      slug: "field",
      title: "In a field",
      description: "FieldLabel names the trigger and Field passes the description, error and invalid state to it, so it needs no aria-label.",
      Component: DatePickerField,
    },
  ],
  api: [
    {
      name: "DatePicker / DateRangePicker",
      rows: [
        ["value", "Date | DateRange", "", "The chosen date, or `{ from, to }` for the range picker."],
        ["onValueChange", "(value) => void", "", "Called with the new value. The range picker sends `{ from }` after the first click and closes once `to` is set."],
        ["placeholder", "string", "\"Pick a date\"", "Text while nothing is chosen; \"Pick a date range\" for the range picker."],
        ["locale", "string", "browser", "BCP 47 tag for the shown date, such as \"id-ID\"."],
        ["name", "string", "", "Submits the date as `YYYY-MM-DD` in a hidden input; the range picker submits `name[from]` and `name[to]`. In a `Form`, a Field `name` gives `onFormSubmit` the date as `YYYY-MM-DD`, a full range as `YYYY-MM-DD/YYYY-MM-DD`."],
        ["id", "string", "", "Id for the trigger. Inside Field it registers with FieldLabel."],
        ["disabled", "boolean", "false", "Disables the trigger. Field's `disabled` does the same."],
        ["className", "string", "", "Extra classes for the trigger, such as `w-full`."],
        ["aria-label", "string", "", "Accessible name outside Field. The shown date is read after it."],
        ["aria-labelledby", "string", "", "Id of a visible label outside Field. The shown date is read after it."],
        ["aria-describedby", "string", "", "Extra description ids; Field adds its FieldDescription and FieldError."],
        ["aria-invalid", "boolean", "", "Red edge and ring. Field's `invalid` sets it for you."],
      ],
    },
  ],
  dos: [
    "Use DateRangePicker for periods (coupon, promotion, report).",
    "Put it in Field with a FieldLabel, or pass `aria-label` when there is no visible label.",
  ],
  donts: ["Don't use it when the date is far in the past or future; use a text field."],
  accessibility: [
    "The trigger is a button named by its label followed by the shown date, such as \"Period Dec 10 – 16, 2026\".",
    "Opening it moves focus into the day grid; arrow keys move between days and Escape closes it, returning focus to the trigger.",
  ],
}
