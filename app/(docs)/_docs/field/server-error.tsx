import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function FieldServerError() {
  return (
    <Field invalid className="w-full max-w-sm">
      <FieldLabel>Project name</FieldLabel>
      <Input defaultValue="harbor-storefront" />
      <FieldError match>harbor-storefront is taken. Try harbor-storefront-2.</FieldError>
    </Field>
  )
}
