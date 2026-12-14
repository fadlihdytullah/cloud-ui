import type { ComponentDoc } from "../types"
import SwitchBasic from "./basic"
import SwitchControlled from "./controlled"
import SwitchDisabled from "./disabled"

export const switchDoc: ComponentDoc = {
  usage: `<Field>
  <FieldLabel className="flex items-center gap-3">
    <Switch defaultChecked />
    Email me when a deploy fails
  </FieldLabel>
</Field>`,
  examples: [
    { slug: "basic", title: "Basic", Component: SwitchBasic },
    { slug: "controlled", title: "Controlled", description: "Read the state to change the copy around it.", Component: SwitchControlled },
    { slug: "disabled", title: "Disabled", description: "Say why it can't change.", Component: SwitchDisabled },
  ],
  api: [
    {
      name: "Switch",
      base: "https://base-ui.com/react/components/switch",
      rows: [
        ["checked / defaultChecked", "boolean", "false", "Controlled or initial state."],
        ["onCheckedChange", "(checked) => void", "", "Called when the user flips it."],
        ["disabled", "boolean", "false", "Dims the switch and blocks changes. Set it on Field to dim the label too."],
        ["name", "string", "", "Submits on or nothing with a form, like a checkbox."],
      ],
    },
  ],
  dos: [
    "Use a switch for a setting that applies at once, with no Save button.",
    "Label the on state: Email me when a deploy fails, not Deploy emails.",
    "In a settings page, put it in a SettingsRow so the label sits left and the switch right.",
  ],
  donts: [
    "Don't use a switch inside a form that needs Save; use a Checkbox.",
    "Don't add On and Off text next to it; the switch shows the state.",
    "Don't use it for a choice between two named options; use a RadioGroup or ToggleGroup.",
  ],
  accessibility: [
    "Renders role=\"switch\" with aria-checked. Space toggles it.",
    "Wrapping it in FieldLabel names it and makes the text clickable.",
    "FieldDescription is read after the label.",
  ],
}
