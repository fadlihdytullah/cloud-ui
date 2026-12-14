import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"

export default function CheckboxSingle() {
  return (
    <Field className="w-full max-w-sm">
      <FieldLabel className="flex items-center gap-2.5">
        <Checkbox />
        Delete the volumes too
      </FieldLabel>
      <FieldDescription className="pl-6.5">Backups are kept for 7 days either way.</FieldDescription>
    </Field>
  )
}
