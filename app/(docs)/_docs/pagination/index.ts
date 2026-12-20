import type { ComponentDoc } from "../types"
import PaginationNumbered from "./basic"

export const pagination: ComponentDoc = {
  usage: "<Pagination page={page} pageCount={24} href={(page) => `/products?page=${page}`} />",
  examples: [{ slug: "basic", title: "Pagination", Component: PaginationNumbered }],
  api: [
    {
      name: "Pagination",
      rows: [
        ["page", "number", "", "Current page, starting at 1."],
        ["pageCount", "number", "", "Total pages."],
        ["href", "(page: number) => string", "", "Address of a page; links keep the page in the URL."],
        ["compact", "boolean", "false", "Only Previous and Next, no numbers."],
        ["preserveScroll", "boolean", "false", "Keep the scroll position when a link is followed, so the table stays in view."],
        ["className", "string", "", "Extra classes on the nav."],
      ],
    },
  ],
  dos: ["Use numbers when people jump around; use `compact` for feeds and short lists.", "Show \"1–10 of 240\" next to it."],
  donts: ["Don't paginate fewer than a page of rows."],
  accessibility: ["The current page has `aria-current=\"page\"`; a disabled step has `aria-disabled`."],
}
