import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function FieldValidation() {
  return (
    <Field className="w-full max-w-sm">
      <FieldLabel>Port</FieldLabel>
      <Input type="number" required min={1} max={65535} defaultValue={8080} />
      <FieldError match="valueMissing">Enter the port your app listens on.</FieldError>
      <FieldError match="rangeUnderflow">Use a port from 1 to 65535.</FieldError>
      <FieldError match="rangeOverflow">Use a port from 1 to 65535.</FieldError>
    </Field>
  )
}
