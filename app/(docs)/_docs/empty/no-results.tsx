import { SearchIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Empty } from "@/components/ui/empty"

export default function EmptyNoResults() {
  return (
    <Empty
      className="w-full max-w-md"
      icon={<SearchIcon />}
      title="No projects match “checkout”"
      description="Check the spelling or search by domain instead."
      action={<Button variant="outline">Clear search</Button>}
    />
  )
}
