import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldLabel } from "@/components/ui/field"

export default function CheckboxDisabled() {
  return (
    <Field disabled>
      <FieldLabel className="flex items-center gap-2.5">
        <Checkbox defaultChecked />
        Encrypt at rest
      </FieldLabel>
    </Field>
  )
}
