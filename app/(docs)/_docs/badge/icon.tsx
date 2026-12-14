import { GitBranchIcon, LockIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"

export default function BadgeIcon() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Badge variant="outline">
        <GitBranchIcon />
        main
      </Badge>
      <Badge variant="secondary">
        <LockIcon />
        Private
      </Badge>
    </div>
  )
}
