import type { ComponentDoc } from "../types"
import ItemAvatar from "./avatar"
import ItemEmpty from "./empty"
import ItemList from "./list"

export const item: ComponentDoc = {
  usage: `<Card variant="framed">
  <CardHeader>
    <CardTitle>Instances</CardTitle>
  </CardHeader>
  <CardContent>
    <Item>
      <ItemContent>
        <ItemTitle>web-1</ItemTitle>
        <ItemDescription>512 MB, 171 hours</ItemDescription>
      </ItemContent>
      <ItemActions>$3.05</ItemActions>
    </Item>
  </CardContent>
</Card>`,
  examples: [
    { slug: "list", title: "In a framed card", Component: ItemList },
    { slug: "avatar", title: "With an avatar and actions", description: "Leading media sits before ItemContent; actions stay on the right.", Component: ItemAvatar },
    { slug: "empty", title: "Empty list", description: "When there are no rows, put an Empty in the inset with border-0.", Component: ItemEmpty },
  ],
  api: [
    { name: "Item", rows: [["…div props", "ComponentProps<\"div\">", "", "One row: at least 44 px tall, wraps its actions under the content when narrow."]] },
    { name: "ItemContent", rows: [["…div props", "ComponentProps<\"div\">", "", "Takes the free space and holds the title and description."]] },
    { name: "ItemTitle / ItemDescription", rows: [["…div / p props", "ComponentProps<\"div\" | \"p\">", "", "The title truncates; the description is small muted text."]] },
    { name: "ItemActions", rows: [["…div props", "ComponentProps<\"div\">", "", "Right-aligned with tabular figures, for values, badges and buttons."]] },
  ],
  dos: [
    "Put Item rows in the CardContent of a Card variant=\"framed\"; the dividers come with it.",
    "Keep one title and at most one line of description per row.",
    "Use ghost icon buttons for row actions, each with an aria-label.",
  ],
  donts: [
    "Don't rebuild rows with divs and borders.",
    "Don't use Items for data people compare across columns; that is a Table.",
    "Don't put a primary button in a row.",
  ],
  accessibility: [
    "Item is a plain div. Add role=\"list\" on CardContent and role=\"listitem\" on rows when it is a list.",
    "Each row is at least 44 px tall, a comfortable touch target.",
  ],
}
