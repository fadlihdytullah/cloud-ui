import { ServerIcon } from "lucide-react"

import { Empty } from "@/components/ui/empty"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export default function TableEmpty() {
  return (
    <div className="w-full overflow-hidden rounded-lg border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Server</TableHead>
            <TableHead>Region</TableHead>
            <TableHead className="text-right">Memory</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow className="hover:bg-transparent">
            <TableCell colSpan={3} className="h-auto p-0">
              <Empty icon={<ServerIcon />} title="No servers yet" description="Servers you create show up here." className="border-0" />
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  )
}
