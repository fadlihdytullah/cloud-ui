import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const people = ["RW", "BS", "SA"]

export default function AvatarGroup() {
  return (
    <div className="flex items-center gap-2">
      <div className="flex -space-x-1.5">
        {people.map((initials) => (
          <Avatar key={initials} className="ring-2 ring-card">
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
        ))}
      </div>
      <span className="text-sm text-muted-foreground">+4 more</span>
    </div>
  )
}
