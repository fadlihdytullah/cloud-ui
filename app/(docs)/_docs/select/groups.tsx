import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const groups = [
  { label: "Asia Pacific", items: [{ value: "sg", label: "Singapore" }, { value: "syd", label: "Sydney" }] },
  { label: "Europe", items: [{ value: "fra", label: "Frankfurt" }, { value: "ams", label: "Amsterdam" }] },
]

export default function SelectGroups() {
  return (
    <Select items={groups.flatMap((group) => group.items)} defaultValue="fra">
      <SelectTrigger aria-label="Region">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {groups.map((group, index) => (
          <SelectGroup key={group.label}>
            {index > 0 && <SelectSeparator />}
            <SelectLabel>{group.label}</SelectLabel>
            {group.items.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        ))}
      </SelectContent>
    </Select>
  )
}
