import type { ComponentDoc } from "../types"
import DropdownMenuCheckbox from "./checkbox"
import DropdownMenuIcons from "./icons"
import DropdownMenuLinks from "./links"
import DropdownMenuRadio from "./radio"
import DropdownMenuRowActions from "./row-actions"
import DropdownMenuSubmenu from "./submenu"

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
    { slug: "radio", title: "Radio items", description: "One choice from a few, such as a sort order. The menu stays open unless the item sets closeOnClick.", Component: DropdownMenuRadio },
    { slug: "submenu", title: "Submenu and shortcuts", description: "A submenu opens on hover, click or the right arrow key. Shortcuts are hints only; bind the keys yourself.", Component: DropdownMenuSubmenu },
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
    {
      name: "DropdownMenuRadioGroup",
      base: "https://base-ui.com/react/components/menu",
      rows: [["value / onValueChange", "any, (value) => void", "", "The picked item's value. Holds a DropdownMenuLabel like a Group does."]],
    },
    {
      name: "DropdownMenuRadioItem",
      base: "https://base-ui.com/react/components/menu",
      rows: [
        ["value", "any", "", "Its value in the group. The picked one shows a dot."],
        ["closeOnClick", "boolean", "false", "Close the menu after picking."],
      ],
    },
    { name: "DropdownMenuSub", base: "https://base-ui.com/react/components/menu", rows: [["open / onOpenChange", "boolean, (open) => void", "", "Controlled open state, rarely needed."]] },
    {
      name: "DropdownMenuSubTrigger",
      base: "https://base-ui.com/react/components/menu",
      rows: [
        ["openOnHover / delay", "boolean, number", "true, 100", "Open the submenu when the pointer rests on the trigger for this many ms."],
        ["children", "ReactNode", "", "The item label. A chevron is added at the end."],
      ],
    },
    {
      name: "DropdownMenuSubContent",
      base: "https://base-ui.com/react/components/menu",
      rows: [
        ["side", `"inline-end" | "inline-start" | …`, `"inline-end"`, "Opens beside the trigger and flips when there is no room."],
        ["sideOffset / alignOffset", "number", "4, -5", "The -5 lines its first item up with the trigger."],
      ],
    },
    { name: "DropdownMenuShortcut", rows: [["children", "string", "", "The keys, such as ⌘E. Text only: bind the keys yourself."]] },
  ],
  dos: [
    "Use a menu for actions on one thing: a row, a project, the account.",
    "Put the destructive item last, after a separator.",
    "Wrap DropdownMenuLabel in a DropdownMenuGroup or DropdownMenuRadioGroup.",
    "Use radio items for one choice that changes a view, such as sort order or density.",
  ],
  donts: [
    "Don't use a menu to pick a value for a form; use a Select.",
    "Don't navigate with onClick; use DropdownMenuLinkItem.",
    "Don't hide the one main action of a page in a menu.",
    "Don't nest submenus more than one level deep.",
    "Don't show a shortcut that isn't bound.",
  ],
  accessibility: [
    "Arrow keys move through items, typing jumps to a match, Escape closes.",
    "The right arrow opens a submenu and the left arrow closes it.",
    "Radio items use role=\"menuitemradio\" with aria-checked.",
    "An icon-only trigger needs an aria-label.",
    "Focus returns to the trigger when the menu closes.",
  ],
}
