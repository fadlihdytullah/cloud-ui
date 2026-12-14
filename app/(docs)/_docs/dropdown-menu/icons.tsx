import { ChevronDownIcon, CopyIcon, GitBranchIcon, RotateCwIcon, TerminalIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export default function DropdownMenuIcons() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        Deploy
        <ChevronDownIcon />
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>
          <RotateCwIcon />
          Redeploy main
        </DropdownMenuItem>
        <DropdownMenuItem>
          <GitBranchIcon />
          Deploy a branch
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <TerminalIcon />
          Open console
        </DropdownMenuItem>
        <DropdownMenuItem>
          <CopyIcon />
          Copy deploy hook
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
