import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DescriptionItem, DescriptionList } from "@/components/ui/description-list"

export default function DescriptionListCard() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Database</CardTitle>
        <CardAction>
          <Button variant="ghost" size="sm">
            Edit
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="px-0">
        <DescriptionList className="rounded-none border-x-0 border-b-0">
          <DescriptionItem label="Engine">PostgreSQL 17</DescriptionItem>
          <DescriptionItem label="Region">Singapore</DescriptionItem>
          <DescriptionItem label="Size">2 vCPU, 4 GB</DescriptionItem>
        </DescriptionList>
      </CardContent>
    </Card>
  )
}
