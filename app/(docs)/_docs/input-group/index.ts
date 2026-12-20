import type { ComponentDoc } from "../types"
import InputGroupUnit from "./basic"
import InputGroupButton from "./button"
import InputGroupDisabled from "./disabled"
import InputGroupInvalid from "./invalid"
import InputGroupUnitEnd from "./unit"

export const inputGroup: ComponentDoc = {
  usage: "<InputGroup>\n  <InputGroupAddon>Rp</InputGroupAddon>\n  <InputGroupInput aria-label=\"Price\" inputMode=\"numeric\" className=\"text-right tabular-nums\" />\n</InputGroup>",
  examples: [
    { slug: "basic", title: "Input group", Component: InputGroupUnit },
    { slug: "unit", title: "Units", description: "Currency sits muted on the left with right-aligned tabular digits; a unit such as kg goes at the end.", Component: InputGroupUnitEnd },
    { slug: "button", title: "With a button", description: "A small ghost button inside the frame, for copy, clear or show.", Component: InputGroupButton },
    { slug: "invalid", title: "Invalid", description: "Set invalid on the Field; the whole frame turns red.", Component: InputGroupInvalid },
    { slug: "disabled", title: "Disabled", description: "Set disabled on the Field; the frame dims with the input.", Component: InputGroupDisabled },
  ],
  api: [
    { name: "InputGroup", rows: [["className", "string", "", "Classes on the frame, which takes the border and focus ring. Set the width here."]] },
    {
      name: "InputGroupAddon",
      rows: [
        ["align", "\"start\" | \"end\"", "\"start\"", "Which side of the input the addon sits on."],
        ["children", "ReactNode", "", "An icon, a unit such as Rp or kg, or a ghost Button with size icon-sm."],
      ],
    },
    { name: "InputGroupInput", base: "https://base-ui.com/react/components/input", rows: [["…", "Input props", "", "Same props as Input. It has no border of its own."]] },
  ],
  dos: [
    "Use it for a unit or currency prefix, a search icon, or a button inside the field.",
    "Right-align money and measures with tabular-nums.",
    "Always label the input (`aria-label` or Field).",
  ],
  donts: ["Don't put a long label inside the addon; labels go above, in Field.", "Don't nest a bordered Button in the frame; use ghost."],
  accessibility: [
    "The frame takes the focus ring when the input is focused.",
    "Invalid and disabled come from Field, so aria-invalid and the error message are wired for you.",
    "Addon text is not read with the input; put the unit in the label when it matters, such as Price (Rp).",
  ],
}
