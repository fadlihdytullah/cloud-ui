import type { ComponentDoc } from "../types"
import SpinnerInButton from "./basic"

export const spinner: ComponentDoc = {
  usage: "<Button disabled aria-busy><Spinner />Saving</Button>",
  examples: [{ slug: "basic", title: "Spinner", Component: SpinnerInButton }],
  api: [
    {
      name: "Spinner",
      rows: [
        ["aria-label", "string", "—", "Only when the spinner stands alone: makes it a status that announces what is busy."],
      ],
    },
  ],
  dos: ["Put it inside a button that started an action, and disable the button.", "Keep the button's label; say what is happening (\"Saving\")."],
  donts: ["Don't use it for page or list loading; use Skeleton in the shape of the content."],
  accessibility: ["Inside a button it is hidden from screen readers, so the label is read once; mark the button `aria-busy`.", "On its own, give it an `aria-label`: it then gets `role=\"status\"`.", "Spinning stops with reduced motion."],
}
