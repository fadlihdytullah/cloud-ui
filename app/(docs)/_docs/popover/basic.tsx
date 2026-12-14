import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from "@/components/ui/popover"

export default function PopoverBasic() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>Usage this month</PopoverTrigger>
      <PopoverContent>
        <div className="flex flex-col gap-0.5">
          <PopoverTitle>$48.20 of $100</PopoverTitle>
          <PopoverDescription>Resets on 1 January. You get an email at 80%.</PopoverDescription>
        </div>
      </PopoverContent>
    </Popover>
  )
}
