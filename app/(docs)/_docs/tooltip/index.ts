import type { ComponentDoc } from "../types"
import TooltipIcon from "./icon"
import TooltipShortcut from "./shortcut"
import TooltipSides from "./sides"

export const tooltip: ComponentDoc = {
  usage: `// Once, near the root
<TooltipProvider>{children}</TooltipProvider>

<Tooltip>
  <TooltipTrigger render={<Button variant="ghost" size="icon" aria-label="Redeploy" />}>
    <RotateCwIcon />
  </TooltipTrigger>
  <TooltipContent>Redeploy</TooltipContent>
</Tooltip>`,
  examples: [
    { slug: "icon", title: "Icon buttons", description: "The aria-label names the button; the tooltip shows the same name to sighted users.", Component: TooltipIcon },
    { slug: "shortcut", title: "With a shortcut", Component: TooltipShortcut },
    { slug: "sides", title: "Sides", Component: TooltipSides },
  ],
  api: [
    {
      name: "TooltipProvider",
      base: "https://base-ui.com/react/components/tooltip",
      rows: [["delay", "number", "600", "Wait in ms before the first tooltip opens. The next one opens at once."]],
    },
    {
      name: "TooltipTrigger",
      base: "https://base-ui.com/react/components/tooltip",
      rows: [["render", "ReactElement", "", "The element that shows the tooltip, usually a Button."]],
    },
    {
      name: "TooltipContent",
      base: "https://base-ui.com/react/components/tooltip",
      rows: [
        ["side", `"top" | "bottom" | "left" | "right"`, `"top"`, "Where it opens. Flips when there is no room."],
        ["align", `"start" | "center" | "end"`, `"center"`, "Alignment against the trigger."],
        ["sideOffset", "number", "6", "Gap in px between trigger and tooltip."],
      ],
    },
  ],
  dos: [
    "Mount TooltipProvider once near the root.",
    "Name icon-only buttons and toolbar actions with a tooltip.",
    "Keep it to a few words, or a name and its shortcut.",
  ],
  donts: [
    "Don't rely on the tooltip as the accessible name; still set aria-label.",
    "Don't put links, buttons or anything the user must read in it.",
    "Don't add tooltips to buttons that already have a text label.",
  ],
  accessibility: [
    "Opens on hover and on keyboard focus, and Escape closes it.",
    "It is visual only. Touch screens never show it.",
  ],
}
