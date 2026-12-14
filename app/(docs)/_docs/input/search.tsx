import { SearchIcon } from "lucide-react"

import { Input } from "@/components/ui/input"

export default function InputSearch() {
  return (
    <div className="relative w-full max-w-sm">
      <SearchIcon aria-hidden className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
      <Input type="search" aria-label="Search projects" placeholder="Search projects" className="pl-8" />
    </div>
  )
}
