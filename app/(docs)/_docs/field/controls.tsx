import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

const regions = [
  { value: "sg", label: "Singapore" },
  { value: "fra", label: "Frankfurt" },
]

export default function FieldControls() {
  return (
    <div className="grid w-full max-w-sm gap-4">
      <Field>
        <FieldLabel>Region</FieldLabel>
        <Select items={regions} defaultValue="sg">
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {regions.map((region) => (
              <SelectItem key={region.value} value={region.value}>
                {region.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <Field>
        <FieldLabel>Build command</FieldLabel>
        <Textarea defaultValue="pnpm install && pnpm build" className="font-mono text-xs" />
        <FieldDescription>Runs in the repository root.</FieldDescription>
      </Field>
    </div>
  )
}
