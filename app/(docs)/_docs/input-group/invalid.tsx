import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"

export default function InputGroupInvalid() {
  return (
    <Field invalid className="w-full max-w-xs">
      <FieldLabel>Discount</FieldLabel>
      <InputGroup>
        <InputGroupInput inputMode="numeric" defaultValue="120" className="text-right tabular-nums" />
        <InputGroupAddon align="end">%</InputGroupAddon>
      </InputGroup>
      <FieldError match>Enter a discount from 0 to 100.</FieldError>
    </Field>
  )
}
