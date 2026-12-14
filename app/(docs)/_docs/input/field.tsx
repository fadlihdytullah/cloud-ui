import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function InputField() {
  return (
    <Field className="w-full max-w-sm">
      <FieldLabel>Project name</FieldLabel>
      <Input placeholder="harbor-storefront" />
      <FieldDescription>Lowercase letters, numbers and dashes.</FieldDescription>
    </Field>
  )
}
