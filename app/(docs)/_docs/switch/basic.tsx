import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Switch } from "@/components/ui/switch"

export default function SwitchBasic() {
  return (
    <Field className="w-full max-w-sm">
      <FieldLabel className="flex items-center gap-3">
        <Switch defaultChecked />
        Email me when a deploy fails
      </FieldLabel>
      <FieldDescription className="pl-11">Sent to every admin on the project.</FieldDescription>
    </Field>
  )
}
