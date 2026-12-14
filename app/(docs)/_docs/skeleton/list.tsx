import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Item, ItemActions, ItemContent } from "@/components/ui/item"
import { Skeleton } from "@/components/ui/skeleton"

export default function SkeletonList() {
  return (
    <Card variant="framed" className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Instances</CardTitle>
      </CardHeader>
      <CardContent role="status" aria-label="Loading instances">
        {[0, 1, 2].map((row) => (
          <Item key={row}>
            <ItemContent className="gap-2">
              <Skeleton className="h-3.5 w-24" />
              <Skeleton className="h-3 w-32" />
            </ItemContent>
            <ItemActions>
              <Skeleton className="h-3.5 w-12" />
            </ItemActions>
          </Item>
        ))}
      </CardContent>
    </Card>
  )
}
