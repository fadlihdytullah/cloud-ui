import type { ComponentDoc } from "../types"
import ButtonDestructive from "./destructive"
import ButtonDisabled from "./disabled"
import ButtonIcon from "./icon"
import ButtonLink from "./link"
import ButtonLoading from "./loading"
import ButtonSizes from "./sizes"
import ButtonVariants from "./variants"

export const button: ComponentDoc = {
  usage: `<Button variant="primary">Create invoice</Button>`,
  examples: [
    { slug: "variants", title: "Variants", Component: ButtonVariants },
    { slug: "sizes", title: "Sizes", description: "Small 24 px, default 28 px and large 32 px on desktop; icon-sm and icon are the square 24 and 28 px. All grow on touch screens.", Component: ButtonSizes },
    { slug: "icon", title: "With an icon", description: "Icons size themselves. An icon-only button needs an aria-label.", Component: ButtonIcon },
    { slug: "destructive", title: "Destructive", description: "Only the confirm inside an AlertDialog. The button that opens it is a ghost with red text.", Component: ButtonDestructive },
    { slug: "disabled", title: "Disabled", description: "Dimmed and skipped by Tab. Say nearby why it can't be used yet.", Component: ButtonDisabled },
    { slug: "loading", title: "Loading", description: "Disable while the request runs and say what is happening.", Component: ButtonLoading },
    { slug: "link", title: "As a link", description: "Navigation gets a link styled with buttonVariants, not a button with an onClick.", Component: ButtonLink },
  ],
  api: [
    {
      name: "Button",
      base: "https://base-ui.com/react/components/button",
      rows: [
        ["variant", `"default" | "primary" | "outline" | "ghost" | "destructive" | "link"`, `"default"`, "primary is the one main action on a screen. destructive only confirms inside an AlertDialog."],
        ["size", `"default" | "sm" | "lg" | "icon" | "icon-sm"`, `"default"`, "Heights 28, 24 and 32 px on desktop; larger on touch screens."],
        ["focusableWhenDisabled", "boolean", "false", "Keeps a disabled button in the tab order, for loading states."],
      ],
    },
    {
      name: "buttonVariants",
      rows: [["({ variant, size, className })", "string", "", "The button classes for a link or any other element."]],
    },
  ],
  dos: [
    "Use one primary button per screen, for the action the page exists for.",
    "Write the label as a verb and its object: Create invoice, not OK.",
    "Use ghost for actions inside rows, menus and toolbars.",
  ],
  donts: [
    "Don't add a colour variant. Cobalt is for focus and selection, not buttons.",
    "Don't use destructive outside an AlertDialog. Use a ghost button with red text to open it.",
    "Don't put an onClick navigation on a button; render a link.",
  ],
  accessibility: [
    "Renders a native button, so Enter and Space activate it.",
    "Icon-only buttons need an aria-label.",
    "Focus shows a 2 px ring offset from the edge.",
  ],
}
