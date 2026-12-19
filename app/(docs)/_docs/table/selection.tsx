"use client"

import { useState } from "react"

import { Checkbox } from "@/components/ui/checkbox"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const servers = [
  { id: "web-1", region: "Singapore", size: "512 MB" },
  { id: "web-2", region: "Singapore", size: "512 MB" },
  { id: "worker", region: "Frankfurt", size: "1 GB" },
]

export default function TableSelection() {
  const [selected, setSelected] = useState<string[]>(["web-2"])
  const all = selected.length === servers.length
  const toggle = (id: string, on: boolean) => setSelected((ids) => (on ? [...ids, id] : ids.filter((x) => x !== id)))

  return (
    <div className="w-full overflow-hidden rounded-lg border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-8">
              <Checkbox
                aria-label="Select all servers"
                checked={all}
                indeterminate={selected.length > 0 && !all}
                onCheckedChange={(on) => setSelected(on ? servers.map((s) => s.id) : [])}
              />
            </TableHead>
            <TableHead>Server</TableHead>
            <TableHead>Region</TableHead>
            <TableHead className="text-right">Memory</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {servers.map((server) => {
            const on = selected.includes(server.id)
            return (
              <TableRow key={server.id} data-selected={on || undefined}>
                <TableCell>
                  <Checkbox aria-label={`Select ${server.id}`} checked={on} onCheckedChange={(next) => toggle(server.id, next)} />
                </TableCell>
                <TableCell className="font-medium">{server.id}</TableCell>
                <TableCell>{server.region}</TableCell>
                <TableCell className="text-right">{server.size}</TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}
