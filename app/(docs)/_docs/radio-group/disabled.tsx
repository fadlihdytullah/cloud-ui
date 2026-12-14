import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

const tiers = [
  { value: "shared", label: "Shared CPU" },
  { value: "dedicated", label: "Dedicated CPU" },
  { value: "gpu", label: "GPU, on the Team plan", disabled: true },
]

export default function RadioGroupDisabled() {
  return (
    <RadioGroup aria-label="Machine type" defaultValue="shared">
      {tiers.map((tier) => (
        <label key={tier.value} className="flex items-center gap-2.5 text-sm has-data-disabled:text-muted-foreground">
          <RadioGroupItem value={tier.value} disabled={tier.disabled} />
          {tier.label}
        </label>
      ))}
    </RadioGroup>
  )
}
