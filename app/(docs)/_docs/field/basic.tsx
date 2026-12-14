import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function FieldBasic() {
  return (
    <Field className="w-full max-w-sm">
      <FieldLabel>Domain</FieldLabel>
      <Input required placeholder="shop.harborpine.com" />
      <FieldDescription>Point a CNAME at cname.cloud-ui.app first.</FieldDescription>
      <FieldError match="valueMissing">Enter a domain.</FieldError>
    </Field>
  )
}
