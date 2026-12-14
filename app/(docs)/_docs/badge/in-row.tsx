import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Item, ItemActions, ItemContent, ItemDescription, ItemTitle } from "@/components/ui/item"

const deploys = [
  { id: "dpl_8f2c", branch: "main", when: "12 minutes ago", status: "Ready", variant: "success" },
  { id: "dpl_7a91", branch: "feat/checkout", when: "1 hour ago", status: "Building", variant: "warning" },
  { id: "dpl_6d03", branch: "fix/cart-total", when: "Yesterday", status: "Failed", variant: "destructive" },
] as const

export default function BadgeInRow() {
  return (
    <Card variant="framed" className="w-full max-w-md">
      <CardContent>
        {deploys.map((deploy) => (
          <Item key={deploy.id}>
            <ItemContent>
              <ItemTitle>{deploy.branch}</ItemTitle>
              <ItemDescription>
                {deploy.id}, {deploy.when}
              </ItemDescription>
            </ItemContent>
            <ItemActions>
              <Badge variant={deploy.variant}>{deploy.status}</Badge>
            </ItemActions>
          </Item>
        ))}
      </CardContent>
    </Card>
  )
}
