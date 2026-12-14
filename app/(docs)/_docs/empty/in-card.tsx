import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Empty } from "@/components/ui/empty"

export default function EmptyInCard() {
  return (
    <Card variant="framed" className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Domains</CardTitle>
        <CardDescription>harbor-storefront</CardDescription>
        <CardAction>
          <Button variant="outline" size="sm">
            Add
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <Empty className="border-0" title="No custom domains" description="The project is live at harbor-storefront.cloud.app." />
      </CardContent>
    </Card>
  )
}
