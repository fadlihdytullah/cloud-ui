import { ActivityIcon, RocketIcon, ScrollTextIcon } from "lucide-react"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function TabsIcons() {
  return (
    <Tabs defaultValue="metrics" className="w-full max-w-md">
      <TabsList>
        <TabsTrigger value="metrics">
          <ActivityIcon />
          Metrics
        </TabsTrigger>
        <TabsTrigger value="deploys">
          <RocketIcon />
          Deployments
        </TabsTrigger>
        <TabsTrigger value="logs">
          <ScrollTextIcon />
          Logs
        </TabsTrigger>
      </TabsList>
      <TabsContent value="metrics">p95 latency 182 ms over the last hour.</TabsContent>
      <TabsContent value="deploys">Last deploy 12 minutes ago by Nadia Rahma.</TabsContent>
      <TabsContent value="logs">No errors in the last hour.</TabsContent>
    </Tabs>
  )
}
