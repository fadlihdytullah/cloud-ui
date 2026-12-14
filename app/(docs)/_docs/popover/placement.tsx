import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverDescription, PopoverTrigger } from "@/components/ui/popover"

const placements = [
  { side: "top", align: "center" },
  { side: "bottom", align: "end" },
  { side: "right", align: "start" },
] as const

export default function PopoverPlacement() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {placements.map(({ side, align }) => (
        <Popover key={side}>
          <PopoverTrigger render={<Button variant="outline" />}>
            {side}, {align}
          </PopoverTrigger>
          <PopoverContent side={side} align={align} className="w-56">
            <PopoverDescription>Flips to the other side when there is no room.</PopoverDescription>
          </PopoverContent>
        </Popover>
      ))}
    </div>
  )
}
