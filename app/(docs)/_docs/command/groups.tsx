"use client"

import { useState } from "react"
import { FileTextIcon, FolderPlusIcon, MoonIcon, UserPlusIcon } from "lucide-react"
import type { LucideIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  CommandContent,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
  CommandTrigger,
} from "@/components/ui/command"

type Action = { label: string; icon: LucideIcon; shortcut?: string }

const groups: { label: string; items: Action[] }[] = [
  {
    label: "Create",
    items: [
      { label: "New project", icon: FolderPlusIcon, shortcut: "N" },
      { label: "Invite member", icon: UserPlusIcon, shortcut: "I" },
    ],
  },
  {
    label: "Go to",
    items: [
      { label: "Billing invoices", icon: FileTextIcon },
      { label: "Toggle dark theme", icon: MoonIcon, shortcut: "T" },
    ],
  },
]

export default function CommandGroups() {
  const [ran, setRan] = useState("")

  return (
    <div className="flex items-center gap-3">
      <CommandDialog>
        <CommandTrigger render={<Button variant="outline" />}>Run a command</CommandTrigger>
        <CommandContent title="Commands" items={groups} itemToStringValue={(action: Action) => action.label}>
          <CommandInput aria-label="Search commands" placeholder="Search commands" />
          <CommandEmpty>No command matches.</CommandEmpty>
          <CommandList className="max-h-80">
            {(group: (typeof groups)[number]) => (
              <CommandGroup key={group.label} heading={group.label} items={group.items}>
                {(command) => (
                  <CommandItem key={command.label} value={command} onClick={() => setRan(command.label)}>
                    <command.icon />
                    {command.label}
                    {command.shortcut && <CommandShortcut>{command.shortcut}</CommandShortcut>}
                  </CommandItem>
                )}
              </CommandGroup>
            )}
          </CommandList>
        </CommandContent>
      </CommandDialog>
      <p role="status" className="text-sm text-muted-foreground">
        {ran && `Ran ${ran}.`}
      </p>
    </div>
  )
}
