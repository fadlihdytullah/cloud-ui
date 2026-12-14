import type { ComponentDoc } from "../types"
import RadioGroupDescription from "./description"
import RadioGroupDisabled from "./disabled"
import RadioGroupHorizontal from "./horizontal"

export const radioGroup: ComponentDoc = {
  usage: `<RadioGroup aria-label="Billing cycle" defaultValue="monthly">
  <label className="flex items-center gap-2.5 text-sm">
    <RadioGroupItem value="monthly" />
    Monthly
  </label>
  <label className="flex items-center gap-2.5 text-sm">
    <RadioGroupItem value="yearly" />
    Yearly
  </label>
</RadioGroup>`,
  examples: [
    { slug: "description", title: "With descriptions", Component: RadioGroupDescription },
    { slug: "horizontal", title: "In a row", description: "For short labels. It wraps on narrow screens.", Component: RadioGroupHorizontal },
    { slug: "disabled", title: "Disabled option", description: "Keep an unavailable option visible and say why.", Component: RadioGroupDisabled },
  ],
  api: [
    {
      name: "RadioGroup",
      base: "https://base-ui.com/react/components/radio",
      rows: [
        ["value / defaultValue", "string", "", "The checked option."],
        ["onValueChange", "(value) => void", "", "Called when the user picks another option."],
        ["disabled", "boolean", "false", "Disables every option."],
        ["name", "string", "", "Submits the value with a form."],
      ],
    },
    {
      name: "RadioGroupItem",
      base: "https://base-ui.com/react/components/radio",
      rows: [
        ["value", "string", "", "This option's value. Required."],
        ["disabled", "boolean", "false", "Disables this option only."],
      ],
    },
  ],
  dos: [
    "Use a RadioGroup for 2 to 5 options that should all be visible.",
    "Pick a sensible default so the group is never empty.",
    "Add a short note under a label when the options differ in cost.",
  ],
  donts: [
    "Don't use it for more than 5 options; use a Select or Combobox.",
    "Don't use it to switch a view or period; use a ToggleGroup.",
    "Don't use it when several options can be on; use checkboxes.",
  ],
  accessibility: [
    "Tab enters the group at the checked option; arrow keys move and select.",
    "Give the group an aria-label or aria-labelledby.",
    "Targets grow to 20 px on touch screens.",
  ],
}
