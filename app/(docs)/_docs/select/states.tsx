import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const regions = [
  { value: "sg", label: "Singapore" },
  { value: "fra", label: "Frankfurt" },
]

export default function SelectStates() {
  return (
    <div className="grid w-full max-w-lg gap-4 sm:grid-cols-2">
      <Field invalid>
        <FieldLabel>Region</FieldLabel>
        <Select items={regions}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Choose a region" />
          </SelectTrigger>
          <SelectContent>
            {regions.map((region) => (
              <SelectItem key={region.value} value={region.value}>
                {region.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <FieldError match>Choose where the database runs.</FieldError>
      </Field>
      <Field disabled>
        <FieldLabel>Region</FieldLabel>
        <Select items={regions} defaultValue="sg" disabled>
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
        <FieldDescription>Fixed once the database exists.</FieldDescription>
      </Field>
    </div>
  )
}
