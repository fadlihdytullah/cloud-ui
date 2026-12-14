import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function TabsBasic() {
  return (
    <Tabs defaultValue="overview" className="w-full max-w-md">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="deploys">Deployments</TabsTrigger>
        <TabsTrigger value="logs">Logs</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">2 instances, healthy for 6 days.</TabsContent>
      <TabsContent value="deploys">14 deployments this week, 1 rolled back.</TabsContent>
      <TabsContent value="logs">No errors in the last hour.</TabsContent>
    </Tabs>
  )
}
