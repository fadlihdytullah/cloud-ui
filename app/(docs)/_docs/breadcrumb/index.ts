import type { ComponentDoc } from "../types"
import BreadcrumbBasic from "./basic"

export const breadcrumb: ComponentDoc = {
  usage: "<Breadcrumb items={[{ label: \"Catalog\", href: \"/catalog\" }, { label: \"Serum 30 ml\" }]} />",
  examples: [{ slug: "basic", title: "Breadcrumb", Component: BreadcrumbBasic }],
  api: [
    {
      name: "Breadcrumb",
      rows: [
        ["items", "{ label: string; href?: string }[]", "", "The last item is the current page and is not a link."],
      ],
    },
  ],
  dos: ["Use it on pages two or more levels deep.", "Keep labels short; they truncate."],
  donts: ["Don't repeat it with the sidebar's active item on top-level pages."],
  accessibility: ["Renders a `nav` with `aria-label=\"Breadcrumb\"` and `aria-current=\"page\"` on the last item."],
}
