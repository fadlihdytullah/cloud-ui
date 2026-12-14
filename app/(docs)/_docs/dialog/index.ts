import type { ComponentDoc } from "../types"
import DialogControlled from "./controlled"
import DialogForm from "./form"
import DialogNoClose from "./no-close"

export const dialog: ComponentDoc = {
  usage: `<Dialog>
  <DialogTrigger render={<Button variant="outline" />}>Rename project</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Rename project</DialogTitle>
      <DialogDescription>Links to the old name stop working.</DialogDescription>
    </DialogHeader>
    {/* fields */}
    <DialogFooter>
      <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
      <DialogClose render={<Button variant="primary" />}>Rename project</DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>`,
  examples: [
    { slug: "form", title: "With a form", Component: DialogForm },
    { slug: "controlled", title: "Controlled", description: "Close it yourself once the request succeeds.", Component: DialogControlled },
    { slug: "no-close", title: "Without the close button", description: "When the footer already has the only way out.", Component: DialogNoClose },
  ],
  api: [
    {
      name: "Dialog",
      base: "https://base-ui.com/react/components/dialog",
      rows: [
        ["open / defaultOpen", "boolean", "false", "Controlled or initial open state."],
        ["onOpenChange", "(open) => void", "", "Called on trigger, Escape, outside click and DialogClose."],
      ],
    },
    {
      name: "DialogContent",
      base: "https://base-ui.com/react/components/dialog",
      rows: [["showCloseButton", "boolean", "true", "The x button in the corner."]],
    },
    {
      name: "DialogTrigger / DialogClose",
      base: "https://base-ui.com/react/components/dialog",
      rows: [["render", "ReactElement", "", "The element to render, usually a Button with its variant."]],
    },
  ],
  dos: [
    "Use a dialog for a short task that needs focus: rename, invite, create.",
    "Title it with the action and repeat the action on the confirm button.",
    "Keep the dialog open and show the error if the request fails.",
  ],
  donts: [
    "Don't confirm a destructive action with a Dialog; use AlertDialog.",
    "Don't put long forms or tables in a dialog; use a Sheet or a page.",
    "Don't open a dialog from a dialog.",
  ],
  accessibility: [
    "Focus moves into the dialog and is trapped until it closes.",
    "Escape and the close button close it, and focus returns to the trigger.",
    "DialogTitle and DialogDescription label the dialog for screen readers.",
  ],
}
