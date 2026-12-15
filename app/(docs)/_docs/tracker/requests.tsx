"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tracker, type TrackerItem } from "@/components/ui/tracker"

// Sample data: the last 40 requests, newest on the right.
const requests: TrackerItem[] = Array.from({ length: 40 }, (_, index) => {
  const status = index === 13 || index === 31 ? "warning" : index === 26 ? "error" : "ok"
  const code = status === "error" ? 500 : 200
  return { status, label: `${code} · GET /api/deploys · ${40 - index}m ago${status === "warning" ? " · 2.4 s" : ""}` }
})

export default function TrackerRequests() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Logs</CardTitle>
        <CardDescription>Last 40 requests · 1 failed, 2 slow</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        <Tracker items={requests} label="Last 40 requests" />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>40m ago</span>
          <span>Now</span>
        </div>
      </CardContent>
    </Card>
  )
}
