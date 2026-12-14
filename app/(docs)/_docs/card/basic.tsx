import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export default function CardBasic() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>harbor-storefront</CardTitle>
        <CardDescription>Last deployed 12 minutes ago</CardDescription>
        <CardAction>
          <Badge variant="success">Running</Badge>
        </CardAction>
      </CardHeader>
      <CardContent className="text-sm">2 instances in Singapore, 512 MB each.</CardContent>
      <CardFooter>
        <Button variant="ghost">View logs</Button>
        <Button>Deploy</Button>
      </CardFooter>
    </Card>
  )
}
