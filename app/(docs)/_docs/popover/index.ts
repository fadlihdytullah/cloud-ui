import type { ComponentDoc } from "../types"
import PopoverBasic from "./basic"
import PopoverForm from "./form"
import PopoverPlacement from "./placement"

export const popover: ComponentDoc = {
  usage: `<Popover>
  <PopoverTrigger render={<Button variant="outline" />}>Usage this month</PopoverTrigger>
  <PopoverContent>
    <PopoverTitle>$48.20 of $100</PopoverTitle>
    <PopoverDescription>Resets on 1 January.</PopoverDescription>
  </PopoverContent>
</Popover>`,
  examples: [
    { slug: "basic", title: "Basic", Component: PopoverBasic },
    { slug: "form", title: "With a form", description: "A small form that doesn't need a whole dialog.", Component: PopoverForm },
    { slug: "placement", title: "Placement", Component: PopoverPlacement },
  ],
  api: [
    {
      name: "Popover",
      base: "https://base-ui.com/react/components/popover",
      rows: [
        ["open / defaultOpen", "boolean", "false", "Controlled or initial open state."],
        ["onOpenChange", "(open) => void", "", "Called on trigger, Escape, outside click and PopoverClose."],
      ],
    },
    {
      name: "PopoverContent",
      base: "https://base-ui.com/react/components/popover",
      rows: [
        ["side", `"top" | "bottom" | "left" | "right"`, `"bottom"`, "Where it opens. Flips when there is no room."],
        ["align", `"start" | "center" | "end"`, `"start"`, "Alignment against the trigger."],
        ["sideOffset", "number", "6", "Gap in px between trigger and popup."],
      ],
    },
  ],
  dos: [
    "Use a popover for extra detail or a one-field form tied to one control.",
    "Give it a PopoverTitle when it holds more than a sentence.",
    "Override the 288 px width with className when the content needs it.",
  ],
  donts: [
    "Don't use it for a list of actions; use a DropdownMenu.",
    "Don't use it for a hint on hover; use a Tooltip.",
    "Don't put anything in it the user must see to finish the task.",
  ],
  accessibility: [
    "Opens on click or Enter, and Escape closes it.",
    "Focus moves into the popup and returns to the trigger on close.",
    "PopoverTitle and PopoverDescription label the popup.",
  ],
}
