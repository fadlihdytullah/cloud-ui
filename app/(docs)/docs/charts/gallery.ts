import type { ComponentType } from "react"

import { ChartAreaDefault } from "@/components/charts/area-default"
import { ChartAreaStacked } from "@/components/charts/area-stacked"
import { ChartBarHighlight } from "@/components/charts/bar-highlight"
import { ChartBarHorizontal } from "@/components/charts/bar-horizontal"
import { ChartBarMultiple } from "@/components/charts/bar-multiple"
import { ChartBarStacked } from "@/components/charts/bar-stacked"
import { ChartDonutTotal } from "@/components/charts/donut-total"
import { ChartLineDefault } from "@/components/charts/line-default"
import { ChartLineReference } from "@/components/charts/line-reference"
import { ChartUsageBarList } from "@/components/charts/usage-bar-list"
import { ChartUsageForecast } from "@/components/charts/usage-forecast"
import { ChartUsageMeters } from "@/components/charts/usage-meters"
import { ChartUsageTracker } from "@/components/charts/usage-tracker"

// One source for the gallery and for scripts/build-registry.mjs, which publishes each as @cloud-ui/chart-<slug>.
export const charts: { slug: string; category: string; title: string; description: string; Component: ComponentType }[] = [
  { slug: "usage-forecast", category: "Usage", title: "Usage forecast", description: "Usage so far, the forecast at the current pace and the limit it will cross.", Component: ChartUsageForecast },
  { slug: "usage-meters", category: "Usage", title: "Usage limits", description: "Quota meters that turn amber near the limit and red at it.", Component: ChartUsageMeters },
  { slug: "usage-tracker", category: "Usage", title: "Request log", description: "One bar per request, coloured by status, with detail on hover.", Component: ChartUsageTracker },
  { slug: "usage-bar-list", category: "Usage", title: "Spend by project", description: "Ranked rows with a bar scaled to the largest value.", Component: ChartUsageBarList },
  { slug: "area-default", category: "Area", title: "Area", description: "One series over time, with the total in the title.", Component: ChartAreaDefault },
  { slug: "area-stacked", category: "Area", title: "Area stacked", description: "Two series that add up to a total.", Component: ChartAreaStacked },
  { slug: "bar-highlight", category: "Bar", title: "Bar highlight", description: "Neutral bars; the peak or the hovered bar turns cobalt and shows its value.", Component: ChartBarHighlight },
  { slug: "bar-horizontal", category: "Bar", title: "Bar horizontal", description: "Ranked categories with the leader in cobalt and values at the bar ends.", Component: ChartBarHorizontal },
  { slug: "bar-multiple", category: "Bar", title: "Bar multiple", description: "Two series side by side, the one that matters in cobalt.", Component: ChartBarMultiple },
  { slug: "bar-stacked", category: "Bar", title: "Bar stacked", description: "Parts of a total, split by a 2px gap.", Component: ChartBarStacked },
  { slug: "line-default", category: "Line", title: "Line", description: "One series with the latest value in the title.", Component: ChartLineDefault },
  { slug: "line-reference", category: "Line", title: "Line with target", description: "A dashed target line, with the series that crosses it in cobalt.", Component: ChartLineReference },
  { slug: "donut-total", category: "Donut", title: "Donut", description: "Shares of one total with the total in the middle.", Component: ChartDonutTotal },
]
