import type { ComponentDoc } from "../types"
import FieldBasic from "./basic"
import FieldControls from "./controls"
import FieldServerError from "./server-error"
import FieldValidation from "./validation"

export const field: ComponentDoc = {
  usage: `<Field>
  <FieldLabel>Domain</FieldLabel>
  <Input required />
  <FieldDescription>Point a CNAME at us first.</FieldDescription>
  <FieldError match="valueMissing">Enter a domain.</FieldError>
</Field>`,
  examples: [
    { slug: "basic", title: "Basic", Component: FieldBasic },
    { slug: "validation", title: "Browser validation", description: "One FieldError per validity state. Only the one that matches shows.", Component: FieldValidation },
    { slug: "server-error", title: "Server error", description: "Set invalid on the Field and match on the error when the server says no.", Component: FieldServerError },
    { slug: "controls", title: "Other controls", description: "Select, Textarea, Combobox and PasswordInput all wire up the same way.", Component: FieldControls },
  ],
  api: [
    {
      name: "Field",
      base: "https://base-ui.com/react/components/field",
      rows: [
        ["invalid", "boolean", "false", "Marks the control invalid, for errors from the server."],
        ["disabled", "boolean", "false", "Disables the control and dims the label."],
        ["name", "string", "", "The field name, used by Form to place server errors."],
        ["validate", "(value) => string | null", "", "Custom check. Return the message to show."],
        ["validationMode", `"onSubmit" | "onBlur" | "onChange"`, `"onSubmit"`, "When the custom check runs."],
      ],
    },
    {
      name: "FieldError",
      base: "https://base-ui.com/react/components/field",
      rows: [["match", `boolean | "valueMissing" | "typeMismatch" | "rangeUnderflow" | …`, "", "Which validity state shows this message. true shows it whenever the field is invalid."]],
    },
    { name: "FieldLabel / FieldDescription", base: "https://base-ui.com/react/components/field", rows: [] },
  ],
  dos: [
    "Wrap every form control in a Field with a visible FieldLabel.",
    "Write the error as the fix: Use a port from 1 to 65535.",
    "Use native constraints (required, type, min, max) before custom validate.",
  ],
  donts: [
    "Don't add id and htmlFor by hand; Field does it.",
    "Don't build your own label, hint or error text under a control.",
    "Don't validate on every keystroke; keep the default onSubmit mode.",
  ],
  accessibility: [
    "The label, description and error are linked to the control by id.",
    "An invalid field sets aria-invalid, and the error is read with the description.",
    "A disabled Field dims its label so it matches the control.",
  ],
}
