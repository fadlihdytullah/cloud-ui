import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"

export default function InputGroupDisabled() {
  return (
    <Field disabled className="w-full max-w-xs">
      <FieldLabel>Subdomain</FieldLabel>
      <InputGroup>
        <InputGroupInput defaultValue="harbor" />
        <InputGroupAddon align="end">.cloud.example</InputGroupAddon>
      </InputGroup>
      <FieldDescription>Set when the store was created.</FieldDescription>
    </Field>
  )
}
