import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function AvatarBasic() {
  return (
    <div className="flex items-center gap-3">
      <Avatar>
        <AvatarImage src="https://github.com/shadcn.png" alt="" />
        <AvatarFallback>SC</AvatarFallback>
      </Avatar>
      <span className="text-sm font-medium">shadcn</span>
    </div>
  )
}
