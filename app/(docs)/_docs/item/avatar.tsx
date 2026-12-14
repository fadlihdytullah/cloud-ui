import { MoreHorizontalIcon } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Item, ItemActions, ItemContent, ItemDescription, ItemTitle } from "@/components/ui/item"

const members = [
  { name: "Nadia Rahma", initials: "NR", email: "nadia@harbor.example", role: "Owner" },
  { name: "Bima Saputra", initials: "BS", email: "bima@harbor.example", role: "Member" },
]

export default function ItemAvatar() {
  return (
    <Card variant="framed" className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Members</CardTitle>
      </CardHeader>
      <CardContent role="list">
        {members.map((member) => (
          <Item key={member.email} role="listitem">
            <Avatar>
              <AvatarFallback>{member.initials}</AvatarFallback>
            </Avatar>
            <ItemContent>
              <ItemTitle>{member.name}</ItemTitle>
              <ItemDescription>{member.email}</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Badge variant="secondary">{member.role}</Badge>
              <Button variant="ghost" size="icon-sm" aria-label={`Actions for ${member.name}`}>
                <MoreHorizontalIcon />
              </Button>
            </ItemActions>
          </Item>
        ))}
      </CardContent>
    </Card>
  )
}
