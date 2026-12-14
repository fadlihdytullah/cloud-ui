import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

export default function TooltipShortcut() {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" />}>Search</TooltipTrigger>
      <TooltipContent className="flex items-center gap-2">
        Search projects
        <kbd className="font-sans text-muted-foreground">⌘K</kbd>
      </TooltipContent>
    </Tooltip>
  )
}
