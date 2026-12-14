import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card"

export default function CardStat() {
  return (
    <div className="grid w-full max-w-md grid-cols-2 gap-3">
      {[
        { label: "Requests", value: "1.2M", note: "Last 30 days" },
        { label: "Spend", value: "$48.20", note: "Of $100 budget" },
      ].map((stat) => (
        <Card key={stat.label}>
          <CardHeader>
            <CardDescription>{stat.label}</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-0.5">
            <span className="text-2xl font-semibold tabular-nums">{stat.value}</span>
            <span className="text-xs text-muted-foreground">{stat.note}</span>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
