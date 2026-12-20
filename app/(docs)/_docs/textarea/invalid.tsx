import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Textarea } from "@/components/ui/textarea"

export default function TextareaInvalid() {
  return (
    <Field invalid className="w-full max-w-sm">
      <FieldLabel>SSH public key</FieldLabel>
      <Textarea defaultValue="ssh-ed25519 AAAAC3Nza" className="font-mono text-xs" />
      <FieldError match>The key is cut off. Paste the whole line from id_ed25519.pub.</FieldError>
    </Field>
  )
}
