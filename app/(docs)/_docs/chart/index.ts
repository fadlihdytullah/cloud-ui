import type { ComponentDoc } from "../types"
import ChartArea from "./area"
import ChartBar from "./bar"
import ChartDonut from "./donut"
import ChartLine from "./line"

export const chart: ComponentDoc = {
  usage: `const config = { web: { label: "Web" }, api: { label: "API" } } satisfies ChartConfig

<ChartContainer config={config} className="aspect-auto h-56">
  <AreaChart data={data}>
    <CartesianGrid vertical={false} />
    <XAxis dataKey="day" tickLine={false} axisLine={false} />
    <ChartTooltip content={<ChartTooltipContent />} />
    <Area dataKey="web" stroke="var(--color-web)" strokeWidth={2} fill="var(--color-web)" fillOpacity={0.1} />
    <Area dataKey="api" stroke="var(--color-api)" strokeWidth={2} fill="var(--color-api)" fillOpacity={0.1} />
    <ChartLegend content={<ChartLegendContent />} />
  </AreaChart>
</ChartContainer>`,
  examples: [
    { slug: "area", title: "Area", description: "Change over time for one to three series.", Component: ChartArea },
    { slug: "bar", title: "Bar", description: "Grey for context, cobalt for the current month. One series needs no legend.", Component: ChartBar },
    { slug: "line", title: "Line", description: "A dashed reference line marks a target or limit.", Component: ChartLine },
    { slug: "donut", title: "Donut", description: "Shares of one total, for up to five categories.", Component: ChartDonut },
  ],
  api: [
    {
      name: "ChartContainer",
      rows: [
        ["config", "ChartConfig", "", "One entry per series or category: { label, color?, dashed? }. The first key is cobalt, the rest grey. Set color to var(--chart-2) … var(--chart-5) only when categories must be told apart; dashed marks a forecast."],
        ["className", "string", "aspect-video", "Set the height: aspect-auto h-56."],
        ["children", "ReactElement", "", "One Recharts chart: AreaChart, BarChart, LineChart or PieChart."],
      ],
    },
    {
      name: "ChartTooltipContent",
      rows: [
        ["formatValue", "(value: number) => string", "toLocaleString", "Format values, for example as money or milliseconds."],
        ["hideLabel", "boolean", "false", "Hide the heading row, for donuts."],
      ],
    },
    { name: "ChartTooltip", rows: [["content", "ReactElement", "", "Recharts Tooltip under a shorter name. Pass content={<ChartTooltipContent />}; other props go to Recharts."]] },
    { name: "ChartLegend", rows: [["content", "ReactElement", "", "Recharts Legend under a shorter name. Pass content={<ChartLegendContent />}; other props go to Recharts."]] },
    { name: "ChartLegendContent", rows: [["className", "string", "", "Extra classes on the legend row."]] },
  ],
  dos: [
    "Put the chart in a Card with a title that says what is plotted and a description with the period.",
    "Use var(--color-<key>) for every mark so the colour follows the series, not its position.",
    "Put the series that matters first in the config so it gets the cobalt; the rest stay grey.",
    "Put the headline number in the card title and what it means in the description.",
    "Draw lines and area edges at 2px, area fills at 10% opacity, bars at most 24px wide with a 4px rounded top.",
    "Show a legend for two or more series; leave it out for one.",
    "Use a dashed ReferenceLine for a target or limit, with its name and number.",
  ],
  donts: [
    "Don't plot more than five series; fold the rest into Other or split into several charts.",
    "Don't use two y-axes; draw two charts instead.",
    "Don't colour text with a series colour; labels and values stay in text colours.",
    "Don't use a chart for one number; use a stat with a Sparkline.",
    "Don't colour every series; a rainbow hides the one that matters.",
    "Don't name a config key after a design token (primary, border, success): it would override that colour inside the chart.",
  ],
  accessibility: [
    "Recharts adds keyboard navigation: focus the chart and use the arrow keys to move the tooltip.",
    "Identity never relies on colour alone: the legend and tooltip name every series.",
    "The palette is checked for colour-blind separation in light and dark mode.",
  ],
}
