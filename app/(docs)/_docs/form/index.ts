import type { ComponentDoc } from "../types"
import FormBasic from "./basic"
import FormServerErrors from "./server-errors"

export const form: ComponentDoc = {
  usage: `<Form onFormSubmit={(values) => save(values)}>
  <Field name="email">
    <FieldLabel>Work email</FieldLabel>
    <Input type="email" required />
    <FieldError match="valueMissing">Enter their work email.</FieldError>
  </Field>
  <Button type="submit" variant="primary">Send invite</Button>
</Form>`,
  examples: [
    { slug: "basic", title: "Basic", description: "Submit it empty: the error shows under the field and focus moves to it.", Component: FormBasic },
    { slug: "server-errors", title: "Server errors", description: "Pass errors keyed by Field name. Each clears when its field changes.", Component: FormServerErrors },
  ],
  api: [
    {
      name: "Form",
      base: "https://base-ui.com/react/components/form",
      rows: [
        ["onFormSubmit", "(values, details) => void", "", "Runs only when every field is valid, with the values keyed by Field name. Prevents the native submit."],
        ["onSubmit", "(event) => void", "", "The native submit event, for a form that posts or reads FormData itself. Also runs only when valid."],
        ["errors", "Record<string, string | string[]>", "", "Errors from the server, keyed by Field name. Shown by a FieldError without match."],
        ["validationMode", `"onSubmit" | "onBlur" | "onChange"`, `"onSubmit"`, "When fields check themselves. A Field's own validationMode wins."],
        ["actionsRef", "RefObject<{ validate }>", "", "Run validation without submitting, for all fields or one by name."],
        ["className", "string", `"flex flex-col gap-4"`, "Stacks fields 16px apart. Pass a layout of your own to replace it."],
      ],
    },
  ],
  dos: [
    "Wrap every form in Form, so errors show inline under each Field instead of as browser bubbles.",
    "Give each Field a name, so onFormSubmit values and server errors line up.",
    "Return field errors from the server through errors; put an error about the whole form in an Alert above the fields.",
  ],
  donts: [
    "Don't use a raw <form>; it shows browser bubbles and skips the Field errors.",
    "Don't disable the submit button until the form is valid; let submit show what is missing.",
  ],
  accessibility: [
    "A blocked submit moves focus to the first invalid control, and its FieldError is read with it.",
    "The browser's own validation bubbles are off (noValidate); the constraints such as required and type still apply.",
  ],
}
