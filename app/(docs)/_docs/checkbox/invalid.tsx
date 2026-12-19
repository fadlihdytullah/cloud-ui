import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"

export default function CheckboxInvalid() {
  return (
    <Field invalid className="w-full max-w-sm">
      <FieldLabel className="flex items-center gap-2.5">
        <Checkbox required />
        I agree to the terms of service
      </FieldLabel>
      <FieldError match className="pl-6.5">
        Accept the terms to create the account.
      </FieldError>
    </Field>
  )
}
