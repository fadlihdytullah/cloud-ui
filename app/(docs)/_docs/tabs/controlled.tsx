"use client"

import { useState } from "react"

import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const counts = { all: 12, running: 9, stopped: 3 }

export default function TabsControlled() {
  const [status, setStatus] = useState<keyof typeof counts>("all")
  return (
    <Tabs value={status} onValueChange={setStatus} className="w-full max-w-md">
      <TabsList>
        {(Object.keys(counts) as (keyof typeof counts)[]).map((key) => (
          <TabsTrigger key={key} value={key} className="capitalize">
            {key}
            <Badge variant="secondary">{counts[key]}</Badge>
          </TabsTrigger>
        ))}
      </TabsList>
      <TabsContent value={status}>
        Showing {counts[status]} {status === "all" ? "" : `${status} `}projects.
      </TabsContent>
    </Tabs>
  )
}
