import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

const cycles = [
  { value: "monthly", label: "Monthly", note: "Billed on the 1st" },
  { value: "yearly", label: "Yearly", note: "Two months free" },
]

export default function RadioGroupDescription() {
  return (
    <RadioGroup aria-label="Billing cycle" defaultValue="monthly">
      {cycles.map((cycle) => (
        <label key={cycle.value} className="flex items-start gap-2.5 text-sm">
          <RadioGroupItem value={cycle.value} className="mt-0.5" />
          <span className="flex flex-col">
            {cycle.label}
            <span className="text-xs text-muted-foreground">{cycle.note}</span>
          </span>
        </label>
      ))}
    </RadioGroup>
  )
}
