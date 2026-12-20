import type { ComponentDoc } from "../types"
import TableBasic from "./basic"
import TableEmpty from "./empty"
import TableFooterExample from "./footer"
import TableFramed from "./framed"
import TableSelection from "./selection"

export const table: ComponentDoc = {
  usage: `<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Invoice</TableHead>
      <TableHead className="text-right">Amount</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>INV-0142</TableCell>
      <TableCell className="text-right">$1,284.50</TableCell>
    </TableRow>
  </TableBody>
</Table>`,
  examples: [
    { slug: "basic", title: "Basic", Component: TableBasic },
    { slug: "framed", title: "Framed", description: "The header sits on the frame and the rows on an inset panel, like a framed Card. Use it for a titled table in a page.", Component: TableFramed },
    { slug: "footer", title: "Caption and footer", description: "A total row goes in TableFooter; the caption names the table.", Component: TableFooterExample },
    { slug: "selection", title: "Selectable rows", description: "Set data-selected on the row and it takes the pressed background; the row checkbox carries the state for screen readers.", Component: TableSelection },
    { slug: "empty", title: "No rows", description: "Replace the rows with an Empty that spans every column.", Component: TableEmpty },
  ],
  api: [
    {
      name: "Table",
      rows: [["variant", `"default" | "framed"`, `"default"`, "framed draws the frame and the inset panel itself; don't add a border around it."], ["…table props", "ComponentProps<\"table\">", "", "Wrapped in a div that scrolls sideways on narrow screens. Numbers use tabular figures."]],
    },
    {
      name: "TableRow",
      rows: [["data-selected", "boolean", "", "Marks the row selected with bg-pressed. aria-selected only belongs on rows of a grid."]],
    },
    {
      name: "TableHead / TableCell",
      rows: [["…th / td props", "ComponentProps<\"th\" | \"td\">", "", "No wrapping by default. Add text-right to number columns, on the head and the cells."]],
    },
  ],
  dos: [
    "Right-align numbers and money, in the header and the cells.",
    "Put a table in a bordered bg-card box, or in a framed Card, so it reads as one surface.",
    "Use the data-table block when you need sorting, filters or pagination.",
  ],
  donts: [
    "Don't use a table for a list with one main column; use Item rows in a framed Card.",
    "Don't sort or filter rows in the browser for server data; let the server query.",
    "Don't make a whole row a link and also put buttons in it.",
  ],
  accessibility: [
    "Renders native table elements, so screen readers announce rows and columns.",
    "Give header checkboxes and icon buttons in cells an aria-label.",
    "A TableCaption names the table for screen readers.",
  ],
}
