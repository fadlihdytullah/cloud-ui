import type { ComponentDoc } from "../types"
import DropdownMenuCheckbox from "./checkbox"
import DropdownMenuIcons from "./icons"
import DropdownMenuLinks from "./links"
import DropdownMenuRowActions from "./row-actions"

export const dropdownMenu: ComponentDoc = {
  usage: `<DropdownMenu>
  <DropdownMenuTrigger render={<Button variant="ghost" size="icon" aria-label="Project actions" />}>
    <MoreHorizontalIcon />
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuGroup>
      <DropdownMenuLabel>harbor-storefront</DropdownMenuLabel>
      <DropdownMenuItem onClick={redeploy}>Redeploy</DropdownMenuItem>
    </DropdownMenuGroup>
    <DropdownMenuSeparator />
    <DropdownMenuItem variant="destructive">Delete project</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,
  examples: [
    { slug: "row-actions", title: "Row actions", Component: DropdownMenuRowActions },
    { slug: "icons", title: "With icons", Component: DropdownMenuIcons },
    { slug: "checkbox", title: "Checkbox items", description: "Toggles that keep the menu open.", Component: DropdownMenuCheckbox },
    { slug: "links", title: "Links", description: "Navigation items render a link, so open in a new tab works.", Component: DropdownMenuLinks },
  ],
  api: [
    {
      name: "DropdownMenuContent",
      base: "https://base-ui.com/react/components/menu",
      rows: [
        ["side", `"top" | "bottom" | "left" | "right"`, `"bottom"`, "Where it opens. Flips when there is no room."],
        ["align", `"start" | "center" | "end"`, `"start"`, "Alignment against the trigger. Use end for menus at the right edge."],
        ["sideOffset", "number", "4", "Gap in px between trigger and menu."],
      ],
    },
    {
      name: "DropdownMenuItem",
      base: "https://base-ui.com/react/components/menu",
      rows: [
        ["variant", `"default" | "destructive"`, `"default"`, "destructive colours the item red. It should open an AlertDialog, not act at once."],
        ["onClick", "(event) => void", "", "Runs the action. onSelect does not exist here."],
        ["closeOnClick", "boolean", "true", "Close the menu after the click."],
      ],
    },
    {
      name: "DropdownMenuLinkItem",
      base: "https://base-ui.com/react/components/menu",
      rows: [["render", "ReactElement", "", "The link to render, usually AppLink with an href."]],
    },
    {
      name: "DropdownMenuCheckboxItem",
      base: "https://base-ui.com/react/components/menu",
      rows: [["checked / onCheckedChange", "boolean, (checked) => void", "", "Controlled checked state."]],
    },
  ],
  dos: [
    "Use a menu for actions on one thing: a row, a project, the account.",
    "Put the destructive item last, after a separator.",
    "Wrap DropdownMenuLabel in a DropdownMenuGroup.",
  ],
  donts: [
    "Don't use a menu to pick a value for a form; use a Select.",
    "Don't navigate with onClick; use DropdownMenuLinkItem.",
    "Don't hide the one main action of a page in a menu.",
  ],
  accessibility: [
    "Arrow keys move through items, typing jumps to a match, Escape closes.",
    "An icon-only trigger needs an aria-label.",
    "Focus returns to the trigger when the menu closes.",
  ],
}
