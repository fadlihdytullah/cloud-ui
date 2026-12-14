import { DownloadIcon, MoreHorizontalIcon, PlusIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function ButtonIcon() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button variant="primary">
        <PlusIcon />
        New project
      </Button>
      <Button variant="outline">
        <DownloadIcon />
        Download
      </Button>
      <Button variant="ghost" size="icon" aria-label="More actions">
        <MoreHorizontalIcon />
      </Button>
    </div>
  )
}
