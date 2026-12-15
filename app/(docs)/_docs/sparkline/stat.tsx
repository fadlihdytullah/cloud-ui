import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card"
import { Sparkline } from "@/components/ui/sparkline"

export default function SparklineStat() {
  return (
    <Card className="w-full max-w-xs">
      <CardHeader>
        <CardDescription>Requests today</CardDescription>
      </CardHeader>
      <CardContent className="flex items-end justify-between gap-4">
        <div className="flex flex-col gap-0.5">
          <span className="text-2xl font-semibold tracking-tight tabular-nums">1.2M</span>
          <span className="text-xs text-muted-foreground">Up 4.1% from yesterday</span>
        </div>
        <Sparkline data={[42, 48, 45, 53, 51, 58, 62, 60, 67]} aria-label="Requests rising through the day" />
      </CardContent>
    </Card>
  )
}
