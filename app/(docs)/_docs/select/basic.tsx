import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const regions = [
  { value: "sg", label: "Singapore" },
  { value: "fra", label: "Frankfurt" },
  { value: "iad", label: "North Virginia" },
]

export default function SelectBasic() {
  return (
    <Select items={regions} defaultValue="sg">
      <SelectTrigger aria-label="Region">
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
  )
}
