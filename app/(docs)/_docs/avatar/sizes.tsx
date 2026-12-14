import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export default function AvatarSizes() {
  return (
    <div className="flex items-center gap-3">
      <Avatar className="size-5 text-[0.625rem]">
        <AvatarFallback>BS</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>BS</AvatarFallback>
      </Avatar>
      <Avatar className="size-9 text-sm">
        <AvatarFallback>BS</AvatarFallback>
      </Avatar>
      <Avatar className="size-9 rounded-md text-sm">
        <AvatarFallback>HP</AvatarFallback>
      </Avatar>
    </div>
  )
}
