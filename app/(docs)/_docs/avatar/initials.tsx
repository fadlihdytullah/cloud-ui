"use client"

import { Avatar, AvatarFallback, initials } from "@/components/ui/avatar"

const names = ["Sekar Ayu", "bima.saputra", "harbor-pine-ops"]

export default function AvatarInitials() {
  return (
    <div className="flex flex-col gap-2">
      {names.map((name) => (
        <div key={name} className="flex items-center gap-3 text-sm">
          <Avatar>
            <AvatarFallback>{initials(name)}</AvatarFallback>
          </Avatar>
          {name}
        </div>
      ))}
    </div>
  )
}
