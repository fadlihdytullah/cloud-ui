import { SearchIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group"
import { Input } from "@/components/ui/input"

export default function ButtonGroupInput() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <ButtonGroup aria-label="Search products" className="w-full">
        <Input aria-label="Search products" placeholder="Search products" />
        <Button variant="outline" size="icon" aria-label="Search">
          <SearchIcon />
        </Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Store domain" className="w-full">
        <ButtonGroupText>https://</ButtonGroupText>
        <Input aria-label="Domain" placeholder="harbor.example" />
      </ButtonGroup>
    </div>
  )
}
