import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Textarea } from "@/components/ui/textarea"

export default function TextareaBasic() {
  return (
    <Field className="w-full max-w-sm">
      <FieldLabel>Release notes</FieldLabel>
      <Textarea placeholder="What changed in this deploy?" />
      <FieldDescription>Shown on the deploy page and in the Slack message.</FieldDescription>
    </Field>
  )
}
