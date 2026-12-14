import { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const usage = [
  { item: "Servers", detail: "3 instances", cost: "$16.76" },
  { item: "Bandwidth", detail: "32.4 GB", cost: "$2.92" },
  { item: "Databases", detail: "1 cluster", cost: "$15.00" },
]

export default function TableFooterExample() {
  return (
    <div className="w-full max-w-md">
      <Table>
        <TableCaption>Usage from 1 Dec to 31 Dec.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Item</TableHead>
            <TableHead>Usage</TableHead>
            <TableHead className="text-right">Cost</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {usage.map((row) => (
            <TableRow key={row.item}>
              <TableCell className="font-medium">{row.item}</TableCell>
              <TableCell className="text-muted-foreground">{row.detail}</TableCell>
              <TableCell className="text-right">{row.cost}</TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={2}>Total</TableCell>
            <TableCell className="text-right">$34.68</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  )
}
