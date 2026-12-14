import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function TabsDisabled() {
  return (
    <Tabs defaultValue="general" className="w-full max-w-md">
      <TabsList>
        <TabsTrigger value="general">General</TabsTrigger>
        <TabsTrigger value="domains">Domains</TabsTrigger>
        <TabsTrigger value="sso" disabled>
          Single sign-on
        </TabsTrigger>
      </TabsList>
      <TabsContent value="general">Name, region and build settings.</TabsContent>
      <TabsContent value="domains">harbor.example and www.harbor.example.</TabsContent>
      <TabsContent value="sso">Available on the Team plan.</TabsContent>
    </Tabs>
  )
}
