import type { ComponentDoc } from "../types"
import DescriptionListBasic from "./basic"
import DescriptionListCard from "./card"
import DescriptionListLong from "./long"

export const descriptionList: ComponentDoc = {
  usage: `<DescriptionList>
  <DescriptionItem label="Customer">Oru Studio</DescriptionItem>
  <DescriptionItem label="Amount">$4,970.25</DescriptionItem>
</DescriptionList>`,
  examples: [
    { slug: "basic", title: "Basic", Component: DescriptionListBasic },
    { slug: "card", title: "In a card", description: "Drop the list's own border when a card already frames it.", Component: DescriptionListCard },
    { slug: "long", title: "Long values", description: "Values wrap instead of overflowing.", Component: DescriptionListLong },
  ],
  api: [
    { name: "DescriptionList", rows: [["…dl props", "ComponentProps<\"dl\">", "", "A bordered card with a divider between items."]] },
    {
      name: "DescriptionItem",
      rows: [
        ["label", "ReactNode", "", "The term, rendered as dt. Children become the dd."],
      ],
    },
  ],
  dos: [
    "Use it for read-only details of one record: an invoice, a server, a customer.",
    "Keep labels short and put the most looked-up value first.",
    "Show status values as a Badge.",
  ],
  donts: [
    "Don't use it for editable settings; use SettingsRow in a SettingsSection.",
    "Don't use it for many records; that is a Table.",
    "Don't leave a value empty; write None or Not set.",
  ],
  accessibility: [
    "Renders a native dl with dt and dd, so each value is read with its label.",
    "Labels stack above values on narrow screens.",
  ],
}
