import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function InputRequired() {
  return (
    <Field className="w-full max-w-sm">
      <FieldLabel>Company name</FieldLabel>
      <Input required placeholder="Harbor & Pine" />
      <FieldError match="valueMissing">Enter the company name.</FieldError>
    </Field>
  )
}
