import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Meter } from "@/components/ui/meter"

export default function MeterUsage() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Usage</CardTitle>
        <CardDescription>Resets on July 1</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <Meter label="Bandwidth" value={62} max={100} valueText="62 GB of 100 GB" />
        <Meter label="Build minutes" value={5400} max={6000} valueText="5,400 of 6,000" />
        <Meter label="Projects" value={10} max={10} valueText="10 of 10" />
      </CardContent>
    </Card>
  )
}
