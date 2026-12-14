import { CopyIcon, RotateCwIcon, TerminalIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

const actions = [
  { label: "Redeploy", icon: RotateCwIcon },
  { label: "Open console", icon: TerminalIcon },
  { label: "Copy URL", icon: CopyIcon },
]

export default function TooltipIcon() {
  return (
    <div className="flex gap-1">
      {actions.map(({ label, icon: Icon }) => (
        <Tooltip key={label}>
          <TooltipTrigger render={<Button variant="ghost" size="icon" aria-label={label} />}>
            <Icon />
          </TooltipTrigger>
          <TooltipContent>{label}</TooltipContent>
        </Tooltip>
      ))}
    </div>
  )
}
