import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

const sizes = ["512 MB", "1 GB", "2 GB", "4 GB"]

export default function RadioGroupHorizontal() {
  return (
    <RadioGroup aria-label="Memory" defaultValue="1 GB" className="flex-row flex-wrap gap-x-5">
      {sizes.map((size) => (
        <label key={size} className="flex items-center gap-2 text-sm">
          <RadioGroupItem value={size} />
          {size}
        </label>
      ))}
    </RadioGroup>
  )
}
