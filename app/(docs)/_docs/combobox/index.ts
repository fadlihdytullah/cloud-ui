import type { ComponentDoc } from "../types"
import ComboboxControlled from "./controlled"
import ComboboxDisabled from "./disabled"
import ComboboxField from "./field"
import ComboboxInvalid from "./invalid"
import ComboboxNoClear from "./no-clear"

export const combobox: ComponentDoc = {
  usage: `<Combobox items={customers}>
  <ComboboxInput placeholder="Search customers" />
  <ComboboxContent>
    <ComboboxEmpty>No customer matches.</ComboboxEmpty>
    <ComboboxList>
      {(customer) => (
        <ComboboxItem key={customer.value} value={customer}>
          {customer.label}
        </ComboboxItem>
      )}
    </ComboboxList>
  </ComboboxContent>
</Combobox>`,
  examples: [
    { slug: "field", title: "In a field", Component: ComboboxField },
    { slug: "controlled", title: "Controlled", description: "Hold the picked item in state to use it elsewhere on the form.", Component: ComboboxControlled },
    { slug: "no-clear", title: "Without the clear button", description: "For a value that must always be set.", Component: ComboboxNoClear },
    { slug: "invalid", title: "Invalid", description: "Set invalid on the Field when the value is missing or rejected.", Component: ComboboxInvalid },
    { slug: "disabled", title: "Disabled", Component: ComboboxDisabled },
  ],
  api: [
    {
      name: "Combobox",
      base: "https://base-ui.com/react/components/combobox",
      rows: [
        ["items", "T[]", "", "Strings, or objects with value and label. The list filters them as the user types."],
        ["value / defaultValue", "T | null", "", "Controlled or initial selection."],
        ["onValueChange", "(value: T | null) => void", "", "Called when the user picks or clears an item."],
        ["disabled", "boolean", "false", "Disables the input and its buttons."],
      ],
    },
    { name: "ComboboxInput", base: "https://base-ui.com/react/components/combobox", rows: [["showClear", "boolean", "true", "The x button that clears the value."]] },
    {
      name: "ComboboxContent",
      base: "https://base-ui.com/react/components/combobox",
      rows: [
        ["side", `"top" | "bottom" | "left" | "right"`, `"bottom"`, "Where the popup opens."],
        ["align", `"start" | "center" | "end"`, `"start"`, "Alignment against the input."],
        ["sideOffset", "number", "4", "Gap in px between input and popup."],
      ],
    },
    { name: "ComboboxList", base: "https://base-ui.com/react/components/combobox", rows: [["children", "(item: T) => ReactNode", "", "Renders each item that matches the search."]] },
    {
      name: "ComboboxItem",
      base: "https://base-ui.com/react/components/combobox",
      rows: [
        ["value", "T", "", "The item from items it stands for. Shows a check when picked."],
        ["disabled", "boolean", "false", "Shown but not selectable."],
      ],
    },
    { name: "ComboboxEmpty", base: "https://base-ui.com/react/components/combobox", rows: [["children", "ReactNode", "", "Shown in place of the list when nothing matches."]] },
  ],
  dos: [
    "Use a Combobox when the list is long or people know what they are looking for.",
    "Write ComboboxEmpty as a sentence: No customer matches.",
    "Label it with a FieldLabel.",
  ],
  donts: [
    "Don't use it for a short fixed list; that is a Select.",
    "Don't filter the items yourself; pass them all and the list filters.",
    "Don't let it create new values silently; add an explicit Create item.",
  ],
  accessibility: [
    "The input is a combobox; arrow keys move through matches and Enter picks one.",
    "Escape closes the list and focus stays in the input.",
    "The clear and toggle buttons are labelled Clear and Show options.",
  ],
}
