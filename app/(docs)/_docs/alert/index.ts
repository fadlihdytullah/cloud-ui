import type { ComponentDoc } from "../types"
import AlertAction from "./action"
import AlertFormError from "./form-error"
import AlertTitleOnly from "./title-only"
import AlertVariants from "./variants"

export const alert: ComponentDoc = {
  usage: `<Alert variant="warning">
  <AlertTitle>90% of your bandwidth is used</AlertTitle>
  <AlertDescription>Upgrade before 31 December to avoid throttling.</AlertDescription>
</Alert>`,
  examples: [
    { slug: "variants", title: "Variants", Component: AlertVariants },
    { slug: "title-only", title: "Title only", description: "When one sentence says it all.", Component: AlertTitleOnly },
    { slug: "action", title: "With an action", description: "Give the user the one step that resolves it.", Component: AlertAction },
    { slug: "form-error", title: "Form error", description: "The Alert carries the error for the whole form; FieldError says what is wrong with one field. Submit with no password to see both.", Component: AlertFormError },
  ],
  api: [
    {
      name: "Alert",
      rows: [["variant", `"default" | "success" | "warning" | "destructive"`, `"default"`, "Picks the icon and its colour. destructive also sets role=\"alert\"."]],
    },
  ],
  dos: [
    "Use an Alert for a lasting state on the page: overdue, read-only, near a limit.",
    "Say what happened and what to do next.",
    "Put a form-wide error above the fields.",
  ],
  donts: [
    "Don't use an Alert for the result of an action; that is a toast.",
    "Don't stack several alerts; merge them or show the most urgent.",
    "Don't use destructive for anything that isn't an error.",
  ],
  accessibility: [
    "destructive alerts use role=\"alert\" and are announced right away.",
    "Other variants have no role, so a banner already on the page stays quiet. Pass role=\"status\" when one appears after an action.",
    "The icon is decoration; the title carries the meaning.",
  ],
}
