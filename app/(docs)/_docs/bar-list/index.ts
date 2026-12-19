import type { ComponentDoc } from "../types"
import BarListSpend from "./spend"

export const barList: ComponentDoc = {
  usage: `<BarList highlight={0} items={[{ name: "harbor-web", detail: "Next.js", value: 182, valueText: "$182" }]} />`,
  examples: [{ slug: "spend", title: "Spend by project", description: "The top row is the story, so it alone is cobalt.", Component: BarListSpend }],
  api: [
    {
      name: "BarList",
      rows: [
        ["items", "{ name, detail?, value, valueText? }[]", "", "Rows in the order to show them, usually largest first. valueText carries the unit."],
        ["highlight", "number", "", "Index of the row to draw in cobalt."],
        ["className", "string", "", "Extra classes on the list."],
      ],
    },
  ],
  dos: ["Sort largest first.", "Write the unit in valueText: \"$182\", \"1.2K\"."],
  donts: ["Don't highlight more than one row.", "Don't use it for change over time; use Chart."],
  accessibility: ["It is a list: names and values are text, the bars are decoration."],
}
