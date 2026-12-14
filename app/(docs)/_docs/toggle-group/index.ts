import type { ComponentDoc } from "../types"
import ToggleGroupControlled from "./controlled"
import ToggleGroupIcons from "./icons"
import ToggleGroupPeriod from "./period"

export const toggleGroup: ComponentDoc = {
  usage: `<ToggleGroup aria-label="Period" defaultValue={["30d"]}>
  <ToggleGroupItem value="7d">7 days</ToggleGroupItem>
  <ToggleGroupItem value="30d">30 days</ToggleGroupItem>
</ToggleGroup>`,
  examples: [
    { slug: "period", title: "Period", Component: ToggleGroupPeriod },
    { slug: "icons", title: "Icons only", description: "Each item needs an aria-label.", Component: ToggleGroupIcons },
    { slug: "controlled", title: "Controlled", description: "Ignore an empty value so one option always stays on.", Component: ToggleGroupControlled },
  ],
  api: [
    {
      name: "ToggleGroup",
      base: "https://base-ui.com/react/components/toggle-group",
      rows: [
        ["value / defaultValue", "string[]", "", "The pressed items. Always an array, even with one."],
        ["onValueChange", "(value) => void", "", "Called with the new list. It is empty when the user unpresses the last item."],
        ["multiple", "boolean", "false", "Lets several items be pressed at once."],
      ],
    },
    {
      name: "ToggleGroupItem",
      base: "https://base-ui.com/react/components/toggle",
      rows: [["value", "string", "", "This item's value. Required."]],
    },
  ],
  dos: [
    "Use it to switch a view, period or filter that updates the page at once.",
    "Keep labels short: 7 days, List, Grid.",
    "Always keep one item pressed in a single-choice group.",
  ],
  donts: [
    "Don't use it for a form value that needs Save; use a RadioGroup.",
    "Don't use it for page sections; use Tabs.",
    "Don't put more than 5 items in one group.",
  ],
  accessibility: [
    "Items are buttons with aria-pressed. Arrow keys move between them.",
    "Give the group an aria-label, and icon-only items their own.",
    "Items grow to 32 px on touch screens.",
  ],
}
