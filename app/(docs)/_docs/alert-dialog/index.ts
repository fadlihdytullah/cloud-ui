import type { ComponentDoc } from "../types"
import AlertDialogAsync from "./async"
import AlertDialogDelete from "./delete"
import AlertDialogFromMenu from "./from-menu"

export const alertDialog: ComponentDoc = {
  usage: `<AlertDialog>
  <AlertDialogTrigger render={<Button variant="ghost" className="text-destructive" />}>
    Delete project
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Delete harbor-storefront?</AlertDialogTitle>
      <AlertDialogDescription>This can't be undone.</AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogClose render={<Button variant="ghost" />}>Cancel</AlertDialogClose>
      <AlertDialogClose render={<Button variant="destructive" />}>Delete project</AlertDialogClose>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,
  examples: [
    { slug: "delete", title: "Delete", Component: AlertDialogDelete },
    { slug: "async", title: "Waiting for the request", description: "Control it, and keep it open until the server answers.", Component: AlertDialogAsync },
    { slug: "from-menu", title: "From a menu item", description: "Open it from state, not by nesting it inside the menu, which closes on click.", Component: AlertDialogFromMenu },
  ],
  api: [
    {
      name: "AlertDialog",
      base: "https://base-ui.com/react/components/alert-dialog",
      rows: [
        ["open / defaultOpen", "boolean", "false", "Controlled or initial open state."],
        ["onOpenChange", "(open) => void", "", "Called on trigger, Escape and AlertDialogClose. Outside clicks don't close it."],
      ],
    },
    {
      name: "AlertDialogTrigger / AlertDialogClose",
      base: "https://base-ui.com/react/components/alert-dialog",
      rows: [["render", "ReactElement", "", "The element to render. The confirm is a Button with variant=\"destructive\"."]],
    },
  ],
  dos: [
    "Use it for actions that destroy data or can't be undone.",
    "Name what goes in the title: Delete harbor-storefront?",
    "Say what else is lost in the description, and repeat the verb on the confirm.",
  ],
  donts: [
    "Don't write OK or Yes on the confirm button.",
    "Don't use the destructive button variant anywhere else.",
    "Don't use it for routine confirmations; most actions can be undone with a toast instead.",
  ],
  accessibility: [
    "Renders role=\"alertdialog\", and focus moves into it and is trapped.",
    "Escape cancels; clicking outside does not.",
    "Focus goes back to where it was when the dialog closes.",
  ],
}
