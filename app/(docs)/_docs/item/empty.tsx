import { DatabaseIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Empty } from "@/components/ui/empty"

export default function ItemEmpty() {
  return (
    <Card variant="framed" className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Databases</CardTitle>
      </CardHeader>
      <CardContent>
        <Empty
          icon={<DatabaseIcon />}
          title="No databases"
          description="Create a cluster to store your app's data."
          action={<Button variant="outline">New cluster</Button>}
          className="border-0"
        />
      </CardContent>
    </Card>
  )
}
