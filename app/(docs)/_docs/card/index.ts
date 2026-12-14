import type { ComponentDoc } from "../types"
import CardBasic from "./basic"
import CardFramed from "./framed"
import CardStat from "./stat"

export const card: ComponentDoc = {
  usage: `<Card>
  <CardHeader>
    <CardTitle>harbor-storefront</CardTitle>
    <CardDescription>Last deployed 12 minutes ago</CardDescription>
    <CardAction>{/* badge or button */}</CardAction>
  </CardHeader>
  <CardContent>…</CardContent>
  <CardFooter>{/* buttons */}</CardFooter>
</Card>`,
  examples: [
    { slug: "basic", title: "Basic", Component: CardBasic },
    { slug: "framed", title: "Framed list", description: "A titled list: the header sits on the frame and rows sit on an inset panel.", Component: CardFramed },
    { slug: "stat", title: "Stats", Component: CardStat },
  ],
  api: [
    {
      name: "Card",
      rows: [["variant", `"default" | "framed"`, `"default"`, "framed turns CardContent into an inset panel of Item rows."]],
    },
  ],
  dos: [
    "Use framed with Item rows for any titled list: members, instances, activity.",
    "Put the one action for the card in CardAction or CardFooter.",
    "Keep stats in their own cards in a grid.",
  ],
  donts: [
    "Don't nest a card in a card.",
    "Don't make the whole card clickable and also put buttons in it.",
    "Don't rebuild a list with divs and borders; use framed and Item.",
  ],
  accessibility: [
    "CardTitle is an h3, so the card shows up in the page outline. Pass role and aria-level to change the level.",
    "Give a framed list role=\"list\" and its rows role=\"listitem\" when the order matters.",
  ],
}
