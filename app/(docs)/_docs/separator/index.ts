import type { ComponentDoc } from "../types"
import SeparatorBasic from "./basic"
import SeparatorLabel from "./label"

export const separator: ComponentDoc = {
  usage: "<Separator />\n<Separator orientation=\"vertical\" />\n<Separator>or with email</Separator>",
  examples: [
    { slug: "basic", title: "Separator", Component: SeparatorBasic },
    { slug: "label", title: "With a label", description: "Children sit between two hairlines, as a caption.", Component: SeparatorLabel },
  ],
  api: [
    {
      name: "Separator",
      rows: [
        ["orientation", "\"horizontal\" | \"vertical\"", "\"horizontal\"", "Direction of the line."],
        ["children", "ReactNode", "", "A caption between two hairlines. Horizontal only."],
      ],
    },
  ],
  dos: ["Use it to split groups that are not already split by space or a card.", "Give a vertical one a height from its parent."],
  donts: ["Don't stack one between every row; use a framed card, whose rows already have hairlines."],
  accessibility: [
    "Renders `role=\"separator\"`, which screen readers announce. Pass `aria-hidden` when it is only visual, such as between toolbar items.",
    "With children, the caption names the separator through `aria-labelledby`.",
  ],
}
