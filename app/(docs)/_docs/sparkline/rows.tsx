import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Item, ItemContent, ItemDescription, ItemTitle } from "@/components/ui/item"
import { Sparkline } from "@/components/ui/sparkline"

const services = [
  { name: "api", region: "Singapore", trend: [12, 14, 13, 17, 16, 19, 21], label: "Traffic rising", rate: "21k" },
  { name: "web", region: "Frankfurt", trend: [20, 20, 21, 21, 21, 22, 22], label: "Traffic flat", rate: "22k" },
  { name: "worker", region: "Virginia", trend: [18, 16, 15, 12, 11, 9, 8], label: "Traffic falling", rate: "8k" },
]

export default function SparklineRows() {
  return (
    <Card variant="framed" className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Services</CardTitle>
      </CardHeader>
      <CardContent>
        {services.map((service) => (
          <Item key={service.name}>
            <ItemContent>
              <ItemTitle>{service.name}</ItemTitle>
              <ItemDescription>{service.region}</ItemDescription>
            </ItemContent>
            <Sparkline data={service.trend} aria-label={service.label} className="h-6 w-20" />
            <span className="w-16 text-right text-sm font-medium tabular-nums">
              {service.rate}
              <span className="text-xs font-normal text-muted-foreground"> /min</span>
            </span>
          </Item>
        ))}
      </CardContent>
    </Card>
  )
}
