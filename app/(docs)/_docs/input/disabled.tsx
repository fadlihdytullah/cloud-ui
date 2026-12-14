import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function InputDisabled() {
  return (
    <Field disabled className="w-full max-w-sm">
      <FieldLabel>Region</FieldLabel>
      <Input defaultValue="Singapore" />
      <FieldDescription>Set when the project was created.</FieldDescription>
    </Field>
  )
}
