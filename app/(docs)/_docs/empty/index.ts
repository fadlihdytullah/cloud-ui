import type { ComponentDoc } from "../types"
import EmptyFirstUse from "./first-use"
import EmptyInCard from "./in-card"
import EmptyNoResults from "./no-results"

export const empty: ComponentDoc = {
  usage: `<Empty
  icon={<ServerIcon />}
  title="No databases yet"
  description="Create a Postgres or MySQL cluster to store data for your projects."
  action={<Button variant="primary">New cluster</Button>}
/>`,
  examples: [
    { slug: "first-use", title: "First use", description: "Nothing has been created yet: explain what goes here and offer to create it.", Component: EmptyFirstUse },
    { slug: "no-results", title: "No results", description: "A search or filter left nothing: offer the way back.", Component: EmptyNoResults },
    { slug: "in-card", title: "In a framed card", description: "Drop the dashed border with className=\"border-0\" inside an inset.", Component: EmptyInCard },
  ],
  api: [
    {
      name: "Empty",
      rows: [
        ["title", "ReactNode", "", "Required. What is missing, in plain words."],
        ["description", "ReactNode", "", "Why it is empty or what shows up here later."],
        ["icon", "ReactNode", "", "A lucide icon, drawn at 20 px in a tile."],
        ["action", "ReactNode", "", "One or two buttons for the next step."],
      ],
    },
  ],
  dos: [
    "Replace the whole list or table with Empty when there are no rows.",
    "Offer the next step: create the first one, or clear the search.",
    "Tell first use apart from no results; they need different actions.",
  ],
  donts: [
    "Don't show an empty table header with no rows under it.",
    "Don't show Empty while data is still loading; use Skeleton.",
    "Don't write cute copy; say what is missing.",
  ],
  accessibility: [
    "The title is an h3, so the empty state shows up in the page outline.",
    "The icon is hidden from screen readers; the title says what is missing.",
    "Announce a change to no results, for example through the search field's description, when it happens as the user types.",
  ],
}
