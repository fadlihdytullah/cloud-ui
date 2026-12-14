import type { ComponentDoc } from "../types"
import ToastPromise from "./promise"
import ToastTypes from "./types"
import ToastUndo from "./undo"

export const toast: ComponentDoc = {
  usage: `// Once, in the root layout
<Toaster />

// Anywhere, after an action
toast.add({ title: "Settings saved", type: "success" })`,
  examples: [
    { slug: "types", title: "Types", description: "The dot carries the type. High priority errors are announced at once.", Component: ToastTypes },
    { slug: "undo", title: "With an action", description: "Offer undo instead of asking for confirmation first.", Component: ToastUndo },
    { slug: "promise", title: "Following a request", description: "One toast that moves from loading to the result.", Component: ToastPromise },
  ],
  api: [
    {
      name: "toast.add",
      base: "https://base-ui.com/react/components/toast",
      rows: [
        ["title", "ReactNode", "", "What happened, in a few words."],
        ["description", "ReactNode", "", "What it means or what to do next."],
        ["type", `"success" | "warning" | "error" | string`, "", "Colours the dot. Leave it out for a neutral message."],
        ["priority", `"low" | "high"`, `"low"`, "high announces it at once to screen readers. Use for errors."],
        ["timeout", "number", "5000", "ms before it closes. 0 keeps it open."],
        ["actionProps", "button props", "", "Shows an action button, for example Undo."],
      ],
    },
    {
      name: "toast.promise / toast.close / toast.update",
      base: "https://base-ui.com/react/components/toast",
      rows: [["promise(promise, { loading, success, error })", "Promise", "", "Shows loading, then swaps to the result."]],
    },
    {
      name: "Toaster",
      base: "https://base-ui.com/react/components/toast",
      rows: [["limit", "number", "3", "How many toasts show at once. Older ones collapse."]],
    },
  ],
  dos: [
    "Mount one Toaster in the root layout.",
    "Use a toast for the result of an action the user just took.",
    "Offer Undo for reversible actions instead of a confirmation.",
  ],
  donts: [
    "Don't use a toast for a lasting state, like an overdue invoice; use an Alert.",
    "Don't put the only copy of important information in a toast; it disappears.",
    "Don't mount more than one Toaster; each one shows every toast.",
  ],
  accessibility: [
    "Toasts are announced by a live region; high priority ones interrupt.",
    "F6 moves focus to the toasts, and Escape dismisses them.",
    "The timer pauses while the pointer or focus is on a toast.",
  ],
}
