"use client"

import type { ReactNode } from "react"
import { MoreHorizontalIcon, PlusIcon } from "lucide-react"

import { AppLink } from "@/lib/ui-router"
import { Badge } from "@/components/ui/badge"
import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuLinkItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { toast, Toaster } from "@/components/ui/toast"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

const regions = [
  { value: "sg", label: "Singapore" },
  { value: "fra", label: "Frankfurt" },
  { value: "iad", label: "North Virginia" },
]

const invoices = [
  { id: "INV-0142", customer: "Harbor & Pine", amount: "$1,284.50", status: "Paid", variant: "success" },
  { id: "INV-0143", customer: "Meridian Seed Cooperative", amount: "$312.00", status: "Paid", variant: "success" },
  { id: "INV-0144", customer: "Oru Studio", amount: "$4,970.25", status: "Due Friday", variant: "warning" },
  { id: "INV-0145", customer: "Quill Freight", amount: "$88.10", status: "Overdue", variant: "destructive" },
] as const

export const demos: Record<string, ReactNode> = {
  button: (
    <div className="flex flex-wrap items-center gap-3">
      <Button>
        <PlusIcon />
        Create invoice
      </Button>
      <Button variant="secondary">Duplicate</Button>
      <Button variant="outline">Export CSV</Button>
      <Button variant="ghost">Cancel</Button>
      <Button variant="destructive">Delete draft</Button>
      <Button disabled>Saving</Button>
      <AppLink href="#button" className={buttonVariants({ variant: "link" })}>
        View history
      </AppLink>
    </div>
  ),
  input: (
    <div className="grid max-w-sm gap-4">
      <label className="grid gap-1.5 text-sm font-medium">
        Project name
        <Input placeholder="harbor-storefront" />
      </label>
      <label className="grid gap-1.5 text-sm font-medium">
        Billing email
        <Input aria-invalid aria-describedby="email-error" defaultValue="accounts@" />
        <span id="email-error" className="font-normal text-destructive">
          Add the part after @.
        </span>
      </label>
    </div>
  ),
  select: (
    <Select items={regions} defaultValue="sg">
      <SelectTrigger aria-label="Region">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {regions.map((region) => (
          <SelectItem key={region.value} value={region.value}>
            {region.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  ),
  switch: (
    <div className="grid gap-3">
      <label className="flex items-center gap-3 text-sm">
        <Switch defaultChecked />
        Email me when a deploy fails
      </label>
      <label className="flex items-center gap-3 text-sm">
        <Switch />
        Pause scheduled jobs
      </label>
    </div>
  ),
  badge: (
    <div className="flex flex-wrap gap-2">
      <Badge>New</Badge>
      <Badge variant="secondary">Draft</Badge>
      <Badge variant="outline">v2.4.1</Badge>
      <Badge variant="success">Paid</Badge>
      <Badge variant="warning">Due Friday</Badge>
      <Badge variant="destructive">Overdue</Badge>
    </div>
  ),
  card: (
    <Card className="max-w-sm">
      <CardHeader>
        <CardTitle>harbor-storefront</CardTitle>
        <CardDescription>Last deployed 12 minutes ago</CardDescription>
        <CardAction>
          <Badge variant="success">Running</Badge>
        </CardAction>
      </CardHeader>
      <CardContent className="text-sm">2 instances in Singapore, 512 MB each.</CardContent>
      <CardFooter>
        <Button size="sm">Deploy</Button>
        <Button size="sm" variant="ghost">
          View logs
        </Button>
      </CardFooter>
    </Card>
  ),
  dialog: (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Rename project</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Rename project</DialogTitle>
          <DialogDescription>Links to the old name stop working.</DialogDescription>
        </DialogHeader>
        <Input aria-label="Project name" defaultValue="harbor-storefront" />
        <DialogFooter>
          <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
          <DialogClose render={<Button />}>Rename project</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  sheet: (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>Open details</SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>INV-0144</SheetTitle>
          <SheetDescription>Oru Studio, due Friday.</SheetDescription>
        </SheetHeader>
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline" className="mx-4 self-start" />}>
            Choose action
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>Send reminder</DropdownMenuItem>
            <DropdownMenuItem>Mark as paid</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SheetContent>
    </Sheet>
  ),
  "dropdown-menu": (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" size="icon" aria-label="Invoice actions" />}>
        <MoreHorizontalIcon />
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuLabel>INV-0144</DropdownMenuLabel>
          <DropdownMenuItem>Send reminder</DropdownMenuItem>
          <DropdownMenuLinkItem render={<AppLink href="#dropdown-menu" />}>Open invoice</DropdownMenuLinkItem>
          <DropdownMenuCheckboxItem defaultChecked>Follow updates</DropdownMenuCheckboxItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">Void invoice</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
  tabs: (
    <Tabs defaultValue="overview">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="deploys">Deployments</TabsTrigger>
        <TabsTrigger value="logs">Logs</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">2 instances, healthy for 6 days.</TabsContent>
      <TabsContent value="deploys">14 deployments this week, 1 rolled back.</TabsContent>
      <TabsContent value="logs">No errors in the last hour.</TabsContent>
    </Tabs>
  ),
  table: (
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
            <TableCell className="text-right tabular-nums">{invoice.amount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
  toast: (
    <>
      <div className="flex flex-wrap gap-3">
        <Button variant="outline" onClick={() => toast.add({ title: "Settings saved", type: "success" })}>
          Save settings
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            toast.add({
              title: "Deploy failed",
              description: "The build ran out of memory. Raise the limit and deploy again.",
              type: "error",
              priority: "high",
            })
          }
        >
          Fail a deploy
        </Button>
      </div>
      <Toaster />
    </>
  ),
  tooltip: (
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" />}>Redeploy</TooltipTrigger>
      <TooltipContent>Builds the latest commit on main.</TooltipContent>
    </Tooltip>
  ),
}

export function Demo({ name }: { name: string }) {
  return demos[name]
}
