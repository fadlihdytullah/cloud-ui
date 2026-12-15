import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function FileUploadNative() {
  return (
    <Field className="w-full max-w-sm">
      <FieldLabel>Logo</FieldLabel>
      <Input type="file" accept="image/*" />
    </Field>
  )
}
