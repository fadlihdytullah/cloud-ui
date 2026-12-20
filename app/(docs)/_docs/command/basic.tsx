"use client"

import { useState } from "react"
import { SearchIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  CommandContent,
  CommandDialog,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
  CommandTrigger,
} from "@/components/ui/command"

const pages = ["Overview", "Projects", "Deployments", "Domains", "Usage", "Settings"]

export default function CommandBasic() {
  const [opened, setOpened] = useState("")

  return (
    <div className="flex items-center gap-3">
      <CommandDialog>
        <CommandTrigger render={<Button variant="outline" />}>
          <SearchIcon />
          Search pages
        </CommandTrigger>
        <CommandContent title="Search pages" items={pages}>
          <CommandInput aria-label="Search pages" placeholder="Search pages" />
          <CommandEmpty>No page matches. Try another word.</CommandEmpty>
          <CommandList className="max-h-80">
            {(page: string) => (
              <CommandItem key={page} value={page} onClick={() => setOpened(page)}>
                {page}
              </CommandItem>
            )}
          </CommandList>
        </CommandContent>
      </CommandDialog>
      <p role="status" className="text-sm text-muted-foreground">
        {opened && `Opened ${opened}.`}
      </p>
    </div>
  )
}
