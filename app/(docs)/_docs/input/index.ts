import type { ComponentDoc } from "../types"
import InputDisabled from "./disabled"
import InputField from "./field"
import InputInvalid from "./invalid"
import InputRequired from "./required"
import InputSearch from "./search"

export const input: ComponentDoc = {
  usage: `<Field>
  <FieldLabel>Project name</FieldLabel>
  <Input placeholder="harbor-storefront" />
  <FieldDescription>Lowercase letters, numbers and dashes.</FieldDescription>
  <FieldError match="valueMissing">Enter a name.</FieldError>
</Field>`,
  examples: [
    { slug: "field", title: "In a field", description: "Field wires the label and description to the input for you.", Component: InputField },
    { slug: "required", title: "Required", description: "The error shows when the form is submitted with the field empty, then updates as the user types.", Component: InputRequired },
    { slug: "invalid", title: "Invalid", description: "Set invalid on the Field when the server rejects the value.", Component: InputInvalid },
    { slug: "search", title: "With an icon", description: "An icon or unit inside the field is an InputGroup, so the frame takes the focus ring.", Component: InputSearch },
    { slug: "disabled", title: "Disabled", Component: InputDisabled },
  ],
  api: [
    { name: "Input", base: "https://base-ui.com/react/components/input", rows: [] },
    {
      name: "Field",
      base: "https://base-ui.com/react/components/field",
      rows: [
        ["invalid", "boolean", "false", "Marks the control invalid and shows a FieldError with match."],
        ["disabled", "boolean", "false", "Disables the control and dims the label."],
        ["name", "string", "", "The form field name, used by Form errors."],
      ],
    },
    {
      name: "FieldError",
      base: "https://base-ui.com/react/components/field",
      rows: [["match", `boolean | "valueMissing" | "typeMismatch" | …`, "", "Which validity state shows this message. true always shows it while the field is invalid."]],
    },
  ],
  dos: [
    "Wrap every input in a Field with a visible FieldLabel.",
    "Say how to fix it in the error: Add the part after @.",
    "Use type, inputMode and autoComplete so phones show the right keyboard.",
  ],
  donts: [
    "Don't use the placeholder as the label.",
    "Don't wire htmlFor and id by hand; Field does it.",
    "Don't validate on every keystroke. Fields validate on submit, then re-check as the user fixes them.",
  ],
  accessibility: [
    "FieldLabel and FieldDescription are linked to the input by id.",
    "An invalid field sets aria-invalid and the error is announced with the description.",
    "Text is 16 px on touch screens so iOS doesn't zoom in.",
  ],
}
