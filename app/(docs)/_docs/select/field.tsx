import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const plans = [
  { value: "starter", label: "Starter, $5 a month" },
  { value: "pro", label: "Pro, $20 a month" },
  { value: "team", label: "Team, $60 a month" },
]

export default function SelectField() {
  return (
    <Field className="w-full max-w-sm">
      <FieldLabel>Plan</FieldLabel>
      <Select items={plans} defaultValue="pro">
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {plans.map((plan) => (
            <SelectItem key={plan.value} value={plan.value}>
              {plan.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <FieldDescription>Changes apply from the next invoice.</FieldDescription>
    </Field>
  )
}
