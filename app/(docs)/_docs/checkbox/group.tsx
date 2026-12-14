import { Checkbox, CheckboxGroup } from "@/components/ui/checkbox"

const reports = [
  { value: "daily", label: "Daily usage summary" },
  { value: "weekly", label: "Weekly cost report" },
  { value: "monthly", label: "Monthly invoice export" },
]

export default function CheckboxGroupExample() {
  return (
    <CheckboxGroup aria-label="Email reports" defaultValue={["daily"]}>
      {reports.map((report) => (
        <label key={report.value} className="flex items-center gap-2.5 text-sm">
          <Checkbox value={report.value} />
          {report.label}
        </label>
      ))}
    </CheckboxGroup>
  )
}
