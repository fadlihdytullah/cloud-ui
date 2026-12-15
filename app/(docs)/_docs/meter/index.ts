import type { ComponentDoc } from "../types"
import MeterSimple from "./simple"
import MeterUsage from "./usage"

export const meter: ComponentDoc = {
  usage: `<Meter label="Bandwidth" value={62} max={100} valueText="62 GB of 100 GB" />`,
  examples: [
    { slug: "usage", title: "Usage", description: "Amber from 80% of the limit, red at it.", Component: MeterUsage },
    { slug: "simple", title: "Percentage", Component: MeterSimple },
  ],
  api: [
    {
      name: "Meter",
      base: "Base UI Meter",
      rows: [
        ["label", "ReactNode", "", "What is measured."],
        ["value", "number", "", "The current amount."],
        ["max", "number", "100", "The limit."],
        ["warnAt", "number", "0.8", "Share of max where the bar turns amber."],
        ["valueText", "string", "percentage", "The text on the right, with the unit. Screen readers read it too."],
      ],
    },
  ],
  dos: [
    "Use it for a quota or a capacity with a known limit.",
    "Write the amount with its unit: \"62 GB of 100 GB\".",
  ],
  donts: [
    "Don't use it for task progress; that is a progress bar or a loading state.",
    "Don't use it without a limit; show the number alone.",
  ],
  accessibility: [
    "Renders role=\"meter\" with the label and the formatted text as its value.",
    "Near and at the limit a warning icon joins the colour, so the state is never colour alone.",
  ],
}
