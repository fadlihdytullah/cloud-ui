import { ChevronDownIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"

export default function ButtonGroupSplit() {
  return (
    <ButtonGroup aria-label="Deploy">
      <Button variant="outline">Deploy</Button>
      <Button variant="outline" size="icon" aria-label="More deploy options">
        <ChevronDownIcon />
      </Button>
    </ButtonGroup>
  )
}
