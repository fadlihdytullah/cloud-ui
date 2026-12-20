import type { ComponentDoc } from "../types"
import SparklineRows from "./rows"
import SparklineStat from "./stat"

export const sparkline: ComponentDoc = {
  usage: `<Sparkline data={[42, 48, 45, 53, 58, 62]} aria-label="Requests rising through the day" />`,
  examples: [
    { slug: "stat", title: "Stat", description: "The number leads; the line shows which way it is going.", Component: SparklineStat },
    { slug: "rows", title: "In rows", Component: SparklineRows },
  ],
  api: [
    {
      name: "Sparkline",
      rows: [
        ["data", "number[]", "", "The values in order. The line fills the box from the lowest to the highest value."],
        ["aria-label", "string", "", "The trend in words, such as \"Requests rising through the day\"."],
        ["className", "string", "h-8 w-24 text-chart-muted", "Size, and colour with a text class. Neutral by default; text-chart-1 marks the one that matters."],
      ],
    },
  ],
  dos: [
    "Pair it with the number and its change in words.",
    "Keep sparklines in a list the same size so they compare.",
  ],
  donts: [
    "Don't add axes or labels; when the reader needs values, use Chart.",
    "Don't colour it green or red for up or down; say the direction in text.",
  ],
  accessibility: ["It renders as role=\"img\"; the aria-label is what screen readers hear, so describe the trend."],
}
