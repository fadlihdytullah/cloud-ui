import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const invoices = [
  { id: "INV-0142", customer: "Harbor & Pine", amount: "$1,284.50", status: "Paid", variant: "success" },
  { id: "INV-0143", customer: "Meridian Seed Cooperative", amount: "$312.00", status: "Paid", variant: "success" },
  { id: "INV-0144", customer: "Oru Studio", amount: "$4,970.25", status: "Due Friday", variant: "warning" },
] as const

export default function TableBasic() {
  return (
    <div className="w-full overflow-hidden rounded-lg border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Invoice</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.map((invoice) => (
            <TableRow key={invoice.id}>
              <TableCell className="font-medium">{invoice.id}</TableCell>
              <TableCell>{invoice.customer}</TableCell>
              <TableCell>
                <Badge variant={invoice.variant}>{invoice.status}</Badge>
              </TableCell>
              <TableCell className="text-right">{invoice.amount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
