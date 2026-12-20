import { SearchIcon } from "lucide-react"

import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"

export default function InputGroupUnit() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <InputGroup>
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
        <InputGroupInput aria-label="Search customers" placeholder="Search customers" />
      </InputGroup>
      <InputGroup>
        <InputGroupAddon>Rp</InputGroupAddon>
        <InputGroupInput aria-label="Price" inputMode="numeric" placeholder="0" className="text-right tabular-nums" />
      </InputGroup>
    </div>
  )
}
