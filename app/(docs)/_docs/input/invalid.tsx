import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function InputInvalid() {
  return (
    <Field invalid className="w-full max-w-sm">
      <FieldLabel>Billing email</FieldLabel>
      <Input type="email" defaultValue="accounts@" />
      <FieldError match>Add the part after @.</FieldError>
    </Field>
  )
}
