import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Item, ItemActions, ItemContent, ItemDescription, ItemTitle } from "@/components/ui/item"

const instances = [
  { name: "web-1", detail: "512 MB, 171 hours", cost: "$3.05" },
  { name: "web-2", detail: "512 MB, 173 hours", cost: "$3.11" },
  { name: "worker", detail: "1 GB, 274 hours", cost: "$10.60" },
]

export default function CardFramed() {
  return (
    <Card variant="framed" className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Instances</CardTitle>
        <CardDescription>harbor-storefront, Singapore</CardDescription>
        <CardAction>
          <Button variant="outline" size="sm">
            Add
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        {instances.map((row) => (
          <Item key={row.name}>
            <ItemContent>
              <ItemTitle>{row.name}</ItemTitle>
              <ItemDescription>{row.detail}</ItemDescription>
            </ItemContent>
            <ItemActions className="font-medium">{row.cost}</ItemActions>
          </Item>
        ))}
      </CardContent>
    </Card>
  )
}
