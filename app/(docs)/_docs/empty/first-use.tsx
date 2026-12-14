import { ServerIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Empty } from "@/components/ui/empty"

export default function EmptyFirstUse() {
  return (
    <Empty
      className="w-full max-w-md"
      icon={<ServerIcon />}
      title="No databases yet"
      description="Create a Postgres or MySQL cluster to store data for your projects."
      action={<Button variant="primary">New cluster</Button>}
    />
  )
}
