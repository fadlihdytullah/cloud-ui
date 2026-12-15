import { BarList } from "@/components/ui/bar-list"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const projects = [
  { name: "harbor-web", detail: "Next.js", value: 182, valueText: "$182" },
  { name: "billing-api", detail: "Laravel", value: 96, valueText: "$96" },
  { name: "docs", detail: "Next.js", value: 41, valueText: "$41" },
  { name: "worker", detail: "Node", value: 28, valueText: "$28" },
  { name: "status-page", detail: "Static", value: 6, valueText: "$6" },
]

export default function BarListSpend() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Spend by project</CardTitle>
        <CardDescription>This month, $353 in total</CardDescription>
      </CardHeader>
      <CardContent>
        <BarList items={projects} highlight={0} />
      </CardContent>
    </Card>
  )
}
