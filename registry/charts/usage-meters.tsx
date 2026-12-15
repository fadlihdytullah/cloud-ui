import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Meter } from "@/components/ui/meter"

export function ChartUsageMeters() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Usage limits</CardTitle>
        <CardDescription>Pro plan · Renews Dec 25</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <Meter label="5-hour window" value={0} valueText="0% used" />
        <Meter label="Weekly" value={40} valueText="40% used" />
        <Meter label="Monthly" value={86} valueText="86% used" />
      </CardContent>
    </Card>
  )
}
