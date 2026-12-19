import type { ComponentDoc } from "../types"
import CheckboxDisabled from "./disabled"
import CheckboxGroupExample from "./group"
import CheckboxInvalid from "./invalid"
import CheckboxParent from "./parent"
import CheckboxSingle from "./single"

export const checkbox: ComponentDoc = {
  usage: `<CheckboxGroup aria-label="Email reports" defaultValue={["daily"]}>
  <label className="flex items-center gap-2.5 text-sm">
    <Checkbox value="daily" />
    Daily usage summary
  </label>
</CheckboxGroup>`,
  examples: [
    { slug: "group", title: "Group", Component: CheckboxGroupExample },
    { slug: "single", title: "Single", description: "A lone checkbox goes in a Field so its description is read out.", Component: CheckboxSingle },
    { slug: "parent", title: "Select all", description: "A parent checkbox turns indeterminate when some children are checked.", Component: CheckboxParent },
    { slug: "invalid", title: "Invalid", description: "A required consent left unchecked. Set invalid on the Field and say what to do.", Component: CheckboxInvalid },
    { slug: "disabled", title: "Disabled", Component: CheckboxDisabled },
  ],
  api: [
    {
      name: "Checkbox",
      base: "https://base-ui.com/react/components/checkbox",
      rows: [
        ["checked / defaultChecked", "boolean", "false", "Controlled or initial state, for a checkbox outside a group."],
        ["onCheckedChange", "(checked) => void", "", "Called when the user toggles it."],
        ["value", "string", "", "Its value inside a CheckboxGroup."],
        ["indeterminate", "boolean", "false", "Shows a dash. Set by the group for a parent checkbox."],
        ["parent", "boolean", "false", "Checks or clears every value in the group's allValues."],
      ],
    },
    {
      name: "CheckboxGroup",
      base: "https://base-ui.com/react/components/checkbox-group",
      rows: [
        ["value / defaultValue", "string[]", "", "The checked values."],
        ["onValueChange", "(value) => void", "", "Called with the new list."],
        ["allValues", "string[]", "", "Every child value, needed for a parent checkbox."],
      ],
    },
  ],
  dos: [
    "Use checkboxes when any number of options can be on, including none.",
    "Make the whole label clickable by wrapping the checkbox in it.",
    "Use a checkbox, not a switch, in a form that has a Save button.",
  ],
  donts: [
    "Don't use checkboxes for one-of-many; use a RadioGroup.",
    "Don't write a negative label like Don't send reports.",
    "Don't hide a required consent behind a pre-checked box.",
  ],
  accessibility: [
    "Renders role=\"checkbox\" with aria-checked, mixed when indeterminate. Space toggles it.",
    "Give a group an aria-label or aria-labelledby.",
    "Targets grow to 20 px on touch screens.",
  ],
}
