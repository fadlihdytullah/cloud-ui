import type { ComponentDoc } from "../types"
import SelectBasic from "./basic"
import SelectField from "./field"
import SelectGroups from "./groups"
import SelectPlaceholder from "./placeholder"
import SelectStates from "./states"

export const select: ComponentDoc = {
  usage: `<Select items={regions} defaultValue="sg">
  <SelectTrigger aria-label="Region">
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="sg">Singapore</SelectItem>
    <SelectItem value="fra">Frankfurt</SelectItem>
  </SelectContent>
</Select>`,
  examples: [
    { slug: "basic", title: "Basic", Component: SelectBasic },
    { slug: "field", title: "In a field", description: "FieldLabel names the trigger, so it needs no aria-label.", Component: SelectField },
    { slug: "placeholder", title: "Placeholder", description: "Leave the value empty when there is no sensible default.", Component: SelectPlaceholder },
    { slug: "groups", title: "Groups", Component: SelectGroups },
    { slug: "states", title: "Invalid and disabled", description: "Field passes both states to the trigger: a red edge and ring, or half strength.", Component: SelectStates },
  ],
  api: [
    {
      name: "Select",
      base: "https://base-ui.com/react/components/select",
      rows: [
        ["items", "{ value, label }[]", "", "Lets SelectValue show the label of the chosen value before the popup opens."],
        ["value / defaultValue", "string | null", "", "Controlled or initial value."],
        ["onValueChange", "(value) => void", "", "Called when the user picks an item."],
      ],
    },
    {
      name: "SelectContent",
      base: "https://base-ui.com/react/components/select",
      rows: [
        ["side", `"top" | "bottom" | "left" | "right"`, `"bottom"`, "Where the popup opens."],
        ["align", `"start" | "center" | "end"`, `"start"`, "Alignment against the trigger."],
        ["sideOffset", "number", "4", "Gap in px between trigger and popup."],
      ],
    },
    { name: "SelectValue", base: "https://base-ui.com/react/components/select", rows: [["placeholder", "ReactNode", "", "Shown while nothing is selected."]] },
  ],
  dos: [
    "Pass items so the trigger shows the label, not the raw value.",
    "Use a Select for 4 to 15 fixed options.",
    "Order options the way people look for them: by size, region or frequency.",
  ],
  donts: [
    "Don't use a Select for 2 or 3 options; a RadioGroup or ToggleGroup shows them all.",
    "Don't use it for long or searchable lists; use a Combobox.",
    "Don't use it to trigger actions; that is a DropdownMenu.",
  ],
  accessibility: [
    "Arrow keys move through items and typing jumps to a match.",
    "Give the trigger a FieldLabel or an aria-label.",
    "Focus returns to the trigger when the popup closes.",
  ],
}
