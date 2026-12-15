import { Meter } from "@/components/ui/meter"

export default function MeterSimple() {
  return (
    <div className="w-full max-w-xs">
      <Meter label="Storage" value={38} />
    </div>
  )
}
