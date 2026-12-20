import { PlusIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function ButtonSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button size="sm">Small</Button>
      <Button>Default</Button>
      <Button size="lg">Large</Button>
      <Button variant="outline" size="icon-sm" aria-label="Add filter">
        <PlusIcon />
      </Button>
      <Button variant="outline" size="icon" aria-label="Add project">
        <PlusIcon />
      </Button>
    </div>
  )
}
