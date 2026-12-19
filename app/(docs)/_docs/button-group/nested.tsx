import { ArchiveIcon, Trash2Icon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"

export default function ButtonGroupNested() {
  return (
    <ButtonGroup aria-label="Invoice toolbar">
      <ButtonGroup aria-label="Pages">
        <Button variant="outline">Previous</Button>
        <Button variant="outline">Next</Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Invoice actions">
        <Button variant="outline" size="icon" aria-label="Archive">
          <ArchiveIcon />
        </Button>
        <Button variant="outline" size="icon" aria-label="Delete">
          <Trash2Icon />
        </Button>
      </ButtonGroup>
    </ButtonGroup>
  )
}
