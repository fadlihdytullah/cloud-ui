import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function AvatarBasic() {
  return (
    <div className="flex items-center gap-3">
      <Avatar>
        <AvatarImage alt="" />
        <AvatarFallback>NR</AvatarFallback>
      </Avatar>
      <span className="text-sm font-medium">Nadia Rahma</span>
    </div>
  )
}
