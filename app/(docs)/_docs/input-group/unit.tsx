import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"

export default function InputGroupUnitEnd() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <InputGroup>
        <InputGroupAddon>Rp</InputGroupAddon>
        <InputGroupInput aria-label="Price" inputMode="numeric" defaultValue="1.250.000" className="text-right tabular-nums" />
      </InputGroup>
      <InputGroup>
        <InputGroupInput aria-label="Weight" inputMode="decimal" defaultValue="2,5" className="text-right tabular-nums" />
        <InputGroupAddon align="end">kg</InputGroupAddon>
      </InputGroup>
    </div>
  )
}
