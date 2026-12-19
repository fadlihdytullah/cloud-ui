import type { ComponentDoc } from "../types"
import BreadcrumbBasic from "./basic"
import BreadcrumbDeepPath from "./deep-path"

export const breadcrumb: ComponentDoc = {
  usage: "<Breadcrumb items={[{ label: \"Catalog\", href: \"/catalog\" }, { label: \"Serum 30 ml\" }]} />",
  examples: [
    { slug: "basic", title: "Breadcrumb", Component: BreadcrumbBasic },
    {
      slug: "deep-path",
      title: "Deep path",
      description: "With `maxItems`, the first item and the last `maxItems - 1` stay; the middle folds into a menu.",
      Component: BreadcrumbDeepPath,
    },
  ],
  api: [
    {
      name: "Breadcrumb",
      rows: [
        ["items", "{ label: string; href?: string }[]", "", "The last item is the current page and is not a link."],
        ["maxItems", "number", "", "Above this many items, keeps the first and the last `maxItems - 1` and folds the rest into a \"Show hidden pages\" menu. At least 2."],
      ],
    },
  ],
  dos: [
    "Use it on pages two or more levels deep.",
    "Keep labels short. It stays on one line: the parents truncate first, the current page last.",
    "Pass `maxItems` where paths can get deep, such as nested folders or categories.",
    "Put `BreadcrumbSeparator` between the items of a trail you lay out yourself, such as a workspace switcher bar, so it uses the same chevron.",
  ],
  donts: ["Don't repeat it with the sidebar's active item on top-level pages."],
  accessibility: [
    "Renders a `nav` with `aria-label=\"Breadcrumb\"` and `aria-current=\"page\"` on the last item.",
    "The folded pages sit behind a button named \"Show hidden pages\"; its menu opens with Enter or Space and moves with the arrow keys.",
  ],
}
