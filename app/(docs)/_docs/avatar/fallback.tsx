import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export default function AvatarFallbackOnly() {
  return (
    <div className="flex items-center gap-3">
      <Avatar>
        <AvatarFallback>NR</AvatarFallback>
      </Avatar>
      <span className="text-sm font-medium">Nadia Rahma</span>
    </div>
  )
}
