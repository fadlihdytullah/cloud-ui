import type { ComponentDoc } from "../types"
import TextareaBasic from "./basic"
import TextareaInvalid from "./invalid"
import TextareaLimit from "./limit"

export const textarea: ComponentDoc = {
  usage: `<Field>
  <FieldLabel>Release notes</FieldLabel>
  <Textarea placeholder="What changed in this deploy?" />
  <FieldDescription>Shown on the deploy page.</FieldDescription>
</Field>`,
  examples: [
    { slug: "basic", title: "In a field", Component: TextareaBasic },
    { slug: "limit", title: "Character limit", description: "Count down when the limit is tight.", Component: TextareaLimit },
    { slug: "invalid", title: "Invalid", Component: TextareaInvalid },
  ],
  api: [
    {
      name: "Textarea",
      base: "https://base-ui.com/react/components/field",
      rows: [
        ["rows", "number", "", "Not needed: it grows with its content from 64 px. Set a max-h class to cap it."],
        ["…textarea props", "ComponentProps<\"textarea\">", "", "value, onChange, maxLength, required and the rest go to the native textarea."],
      ],
    },
  ],
  dos: [
    "Use it for text that runs past one line: notes, messages, keys.",
    "Wrap it in a Field with a visible FieldLabel.",
    "Show a count when there is a hard limit.",
  ],
  donts: [
    "Don't use it for a single-line value like a name or URL; use an Input.",
    "Don't use the placeholder as the label.",
    "Don't turn off resizing.",
  ],
  accessibility: [
    "It is a Field control, so the label, description and aria-invalid wire up on their own.",
    "Text is 16 px on touch screens so iOS doesn't zoom in.",
  ],
}
