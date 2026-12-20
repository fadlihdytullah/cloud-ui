import type { ComponentDoc } from "../types"
import BadgeIcon from "./icon"
import BadgeInRow from "./in-row"
import BadgeStatus from "./status"
import BadgeVariants from "./variants"

export const badge: ComponentDoc = {
  usage: `<Badge variant="success">Running</Badge>`,
  examples: [
    { slug: "status", title: "Status", description: "success, warning and destructive add a coloured dot; the text stays neutral.", Component: BadgeStatus },
    { slug: "variants", title: "Labels", description: "default for something new, secondary and outline for plain metadata.", Component: BadgeVariants },
    { slug: "icon", title: "With an icon", description: "Icons shrink to 12 px.", Component: BadgeIcon },
    { slug: "in-row", title: "In a list", Component: BadgeInRow },
  ],
  api: [
    {
      name: "Badge",
      rows: [["variant", `"default" | "secondary" | "outline" | "success" | "warning" | "destructive"`, `"default"`, "The last three are for status only and show a dot in that colour."]],
    },
    { name: "badgeVariants", rows: [["({ variant, className })", "string", "", "The badge classes for another non-interactive element, such as a time or a code. Not for links or buttons."]] },
  ],
  dos: [
    "Use the status variants for state: Running, Paid, Overdue.",
    "Keep it to one or two words.",
    "Use the same word and colour for a state everywhere in the app.",
  ],
  donts: [
    "Don't make a badge clickable; use a Button or a link.",
    "Don't use success, warning or destructive for decoration.",
    "Don't put a badge inside a heading; place it next to it.",
  ],
  accessibility: [
    "The colour dot is decoration, so the text must say the state on its own.",
    "Renders a span; it adds no role or announcement.",
  ],
}
