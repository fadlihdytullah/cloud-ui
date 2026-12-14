import type { ComponentDoc } from "../types"
import SheetDetails from "./details"
import SheetForm from "./form"
import SheetSides from "./sides"

export const sheet: ComponentDoc = {
  usage: `<Sheet>
  <SheetTrigger render={<Button variant="outline" />}>View deployment</SheetTrigger>
  <SheetContent>
    <SheetHeader>
      <SheetTitle>dpl_8f2a1c</SheetTitle>
      <SheetDescription>Deployed 12 minutes ago.</SheetDescription>
    </SheetHeader>
    {/* content, padded with px-4 */}
    <SheetFooter>
      <SheetClose render={<Button variant="ghost" />}>Close</SheetClose>
    </SheetFooter>
  </SheetContent>
</Sheet>`,
  examples: [
    { slug: "details", title: "Details", description: "Show a record next to the list it came from.", Component: SheetDetails },
    { slug: "form", title: "With a form", description: "Longer forms that would crowd a dialog.", Component: SheetForm },
    { slug: "sides", title: "Sides", Component: SheetSides },
  ],
  api: [
    {
      name: "Sheet",
      base: "https://base-ui.com/react/components/dialog",
      rows: [
        ["open / defaultOpen", "boolean", "false", "Controlled or initial open state."],
        ["onOpenChange", "(open) => void", "", "Called on trigger, Escape, outside click and SheetClose."],
      ],
    },
    {
      name: "SheetContent",
      base: "https://base-ui.com/react/components/dialog",
      rows: [["side", `"top" | "right" | "bottom" | "left"`, `"right"`, "The edge it slides in from. Left and right are 3/4 of the screen, at most 384 px."]],
    },
    {
      name: "SheetTrigger / SheetClose",
      base: "https://base-ui.com/react/components/dialog",
      rows: [["render", "ReactElement", "", "The element to render, usually a Button with its variant."]],
    },
  ],
  dos: [
    "Use a sheet for details or a form the user fills while keeping the list in mind.",
    "Open from the right for details and from the left for navigation on phones.",
    "Keep the actions in SheetFooter so they stay at the bottom.",
  ],
  donts: [
    "Don't use a sheet for a quick confirmation; use AlertDialog.",
    "Don't stack a sheet on a sheet.",
    "Don't fill it edge to edge; pad the content with px-4 like the header.",
  ],
  accessibility: [
    "It is a modal dialog: focus moves in, is trapped, and returns to the trigger on close.",
    "Escape and the close button close it.",
    "SheetTitle and SheetDescription label it for screen readers.",
  ],
}
