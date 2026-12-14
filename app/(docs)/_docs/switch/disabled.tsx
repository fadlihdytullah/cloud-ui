import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Switch } from "@/components/ui/switch"

export default function SwitchDisabled() {
  return (
    <Field disabled className="w-full max-w-sm">
      <FieldLabel className="flex items-center gap-3">
        <Switch defaultChecked />
        Automatic backups
      </FieldLabel>
      <FieldDescription className="pl-11">Always on for the Pro plan.</FieldDescription>
    </Field>
  )
}
