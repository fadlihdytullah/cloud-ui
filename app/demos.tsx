"use client"

import { useState, type ReactNode } from "react"
import { ChevronDownIcon, FilterIcon, InboxIcon, MoreHorizontalIcon, PlusIcon, SearchIcon } from "lucide-react"

import { AppLink } from "@/lib/ui-router"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Avatar, AvatarFallback, AvatarImage, initials } from "@/components/ui/avatar"
import { Checkbox, CheckboxGroup } from "@/components/ui/checkbox"
import { PasswordInput, PasswordMeter, PasswordRules } from "@/components/ui/password-input"
import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox"
import { DescriptionItem, DescriptionList } from "@/components/ui/description-list"
import { Item, ItemActions, ItemContent, ItemDescription, ItemTitle } from "@/components/ui/item"
import { Empty } from "@/components/ui/empty"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { Popover, PopoverClose, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from "@/components/ui/popover"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Skeleton } from "@/components/ui/skeleton"
import { Textarea } from "@/components/ui/textarea"
import FileUploadDropzone from "./(docs)/_docs/file-upload/dropzone"
import FormBasic from "./(docs)/_docs/form/basic"
import CommandBasic from "./(docs)/_docs/command/basic"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Separator } from "@/components/ui/separator"
import { Spinner } from "@/components/ui/spinner"
import { ButtonGroup, ButtonGroupSeparator } from "@/components/ui/button-group"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Breadcrumb } from "@/components/ui/breadcrumb"
import { Pagination } from "@/components/ui/pagination"
import { Calendar } from "@/components/ui/calendar"
import { DatePicker, DateRangePicker } from "@/components/ui/date-picker"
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
import { Meter } from "@/components/ui/meter"
import { Sparkline } from "@/components/ui/sparkline"
import { BarList } from "@/components/ui/bar-list"
import { Tracker } from "@/components/ui/tracker"
import ChartArea from "./(docs)/_docs/chart/area"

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


const customers = [
  { value: "harbor", label: "Harbor & Pine" },
  { value: "meridian", label: "Meridian Seed Cooperative" },
  { value: "oru", label: "Oru Studio" },
  { value: "quill", label: "Quill Freight" },
  { value: "tanjung", label: "Tanjung Logistics" },
  { value: "kopi", label: "Kopi Kenangan Senja" },
]

function PasswordDemo() {
  const [rules, setRules] = useState("")
  const [full, setFull] = useState("harbor-pine")
  return (
    <div className="grid w-full max-w-sm gap-6">
      <Field>
        <FieldLabel>Password</FieldLabel>
        <PasswordInput autoComplete="current-password" />
      </Field>
      <Field>
        <FieldLabel>New password</FieldLabel>
        <PasswordInput autoComplete="new-password" value={rules} onChange={(event) => setRules(event.target.value)} />
        <PasswordRules value={rules} />
      </Field>
      <Field>
        <FieldLabel>New password</FieldLabel>
        <PasswordInput autoComplete="new-password" value={full} onChange={(event) => setFull(event.target.value)} />
        <PasswordMeter value={full} />
        <PasswordRules value={full} />
      </Field>
    </div>
  )
}

const people = [
  { name: "Rani Wulandari", src: "" },
  { name: "Bima Saputra", src: "" },
  { name: "Sekar Ayu", src: "" },
]

export const demos: Record<string, ReactNode> = {
  button: (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="primary">
        <PlusIcon />
        Create invoice
      </Button>
      <Button>Save draft</Button>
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
    <div className="grid w-full max-w-sm gap-4">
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
        <Button variant="ghost">View logs</Button>
        <Button>Deploy</Button>
      </CardFooter>
    </Card>
  ),
  item: (
    <Card variant="framed" className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Instances</CardTitle>
        <CardDescription>harbor-storefront, Singapore</CardDescription>
        <CardAction>
          <Button variant="outline" size="sm">Add</Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        {[
          { name: "web-1", detail: "512 MB, 171 hours", cost: "$3.05" },
          { name: "web-2", detail: "512 MB, 173 hours", cost: "$3.11" },
          { name: "worker", detail: "1 GB, 274 hours", cost: "$10.60" },
        ].map((row) => (
          <Item key={row.name}>
            <ItemContent>
              <ItemTitle>{row.name}</ItemTitle>
              <ItemDescription>{row.detail}</ItemDescription>
            </ItemContent>
            <ItemActions className="font-medium">{row.cost}</ItemActions>
          </Item>
        ))}
      </CardContent>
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
  field: (
    <div className="grid w-full max-w-sm gap-4">
      <Field>
        <FieldLabel>Company name</FieldLabel>
        <Input required placeholder="Harbor & Pine" />
        <FieldDescription>Printed on every invoice.</FieldDescription>
        <FieldError match="valueMissing">Enter the company name.</FieldError>
      </Field>
      <Field invalid>
        <FieldLabel>Tax number</FieldLabel>
        <Input defaultValue="01.234" />
        <FieldError match>Use the 15-digit number on the tax card.</FieldError>
      </Field>
    </div>
  ),
  form: <FormBasic />,
  textarea: (
    <Field className="w-full max-w-sm">
      <FieldLabel>Delivery note</FieldLabel>
      <Textarea placeholder="Leave at the loading dock after 10:00." />
      <FieldDescription>The driver sees this on the delivery order.</FieldDescription>
    </Field>
  ),
  "file-upload": <FileUploadDropzone />,
  checkbox: (
    <CheckboxGroup aria-label="Send reports" defaultValue={["daily"]}>
      {[
        { value: "daily", label: "Daily sales summary" },
        { value: "weekly", label: "Weekly stock report" },
        { value: "monthly", label: "Monthly invoice export" },
      ].map((item) => (
        <label key={item.value} className="flex items-center gap-2.5 text-sm">
          <Checkbox value={item.value} />
          {item.label}
        </label>
      ))}
    </CheckboxGroup>
  ),
  "radio-group": (
    <RadioGroup aria-label="Billing cycle" defaultValue="monthly">
      {[
        { value: "monthly", label: "Monthly", note: "Billed on the 1st" },
        { value: "yearly", label: "Yearly", note: "Two months free" },
      ].map((item) => (
        <label key={item.value} className="flex items-start gap-2.5 text-sm">
          <RadioGroupItem value={item.value} className="mt-0.5" />
          <span className="flex flex-col">
            {item.label}
            <span className="text-xs text-muted-foreground">{item.note}</span>
          </span>
        </label>
      ))}
    </RadioGroup>
  ),
  "alert-dialog": (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="ghost" className="text-destructive hover:text-destructive" />}>Void invoice</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Void INV-0144?</AlertDialogTitle>
          <AlertDialogDescription>Oru Studio can no longer pay it. You can issue a new invoice afterwards.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button variant="ghost" />}>Keep invoice</AlertDialogClose>
          <AlertDialogClose render={<Button variant="destructive" />}>Void invoice</AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
  "password-input": <PasswordDemo />,
  command: <CommandBasic />,
  combobox: (
    <Field className="w-full max-w-xs">
      <FieldLabel>Customer</FieldLabel>
      <Combobox items={customers}>
        <ComboboxInput placeholder="Search customers" />
        <ComboboxContent>
          <ComboboxEmpty>No customer matches.</ComboboxEmpty>
          <ComboboxList>
            {(item: (typeof customers)[number]) => (
              <ComboboxItem key={item.value} value={item}>
                {item.label}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  ),
  popover: (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>
        <FilterIcon />
        Filter
      </PopoverTrigger>
      <PopoverContent>
        <div className="flex flex-col gap-0.5">
          <PopoverTitle>Filter invoices</PopoverTitle>
          <PopoverDescription>Applies to the table below.</PopoverDescription>
        </div>
        <CheckboxGroup aria-label="Status" defaultValue={["due", "overdue"]} className="gap-2">
          {["Paid", "Due", "Overdue"].map((label) => (
            <label key={label} className="flex items-center gap-2.5">
              <Checkbox value={label.toLowerCase()} />
              {label}
            </label>
          ))}
        </CheckboxGroup>
        <div className="flex justify-end gap-1.5 border-t pt-3">
          <PopoverClose render={<Button variant="ghost" />}>Reset</PopoverClose>
          <PopoverClose render={<Button />}>Apply</PopoverClose>
        </div>
      </PopoverContent>
    </Popover>
  ),
  alert: (
    <div className="grid w-full max-w-md gap-3">
      <Alert>
        <AlertTitle>Prices change on 1 January</AlertTitle>
        <AlertDescription>New prices apply to invoices issued from then on.</AlertDescription>
      </Alert>
      <Alert variant="warning">
        <AlertTitle>Stock is low for 3 products</AlertTitle>
        <AlertDescription>Reorder before Friday to keep deliveries on time.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <AlertTitle>The bank import failed</AlertTitle>
        <AlertDescription>Row 18 has no amount. Fix the file and upload it again.</AlertDescription>
      </Alert>
    </div>
  ),
  empty: (
    <Empty
      className="w-full max-w-md"
      icon={<InboxIcon />}
      title="No invoices yet"
      description="Invoices show up here after the first sale."
      action={<Button>Create invoice</Button>}
    />
  ),
  "description-list": (
    <DescriptionList className="w-full max-w-md">
      <DescriptionItem label="Customer">Oru Studio</DescriptionItem>
      <DescriptionItem label="Status">
        <Badge variant="warning">Due Friday</Badge>
      </DescriptionItem>
      <DescriptionItem label="Amount">$4,970.25</DescriptionItem>
      <DescriptionItem label="Issued">12 Dec 2026</DescriptionItem>
    </DescriptionList>
  ),
  avatar: (
    <div className="flex items-center gap-4">
      <div className="flex -space-x-1.5">
        {people.map((person) => (
          <Avatar key={person.name} className="ring-2 ring-card">
            <AvatarImage src={person.src || undefined} alt="" />
            <AvatarFallback>{initials(person.name)}</AvatarFallback>
          </Avatar>
        ))}
      </div>
      <Avatar className="size-9 rounded-md text-sm">
        <AvatarFallback>{initials("Harbor Pine")}</AvatarFallback>
      </Avatar>
    </div>
  ),
  skeleton: (
    <div className="flex w-full max-w-sm items-center gap-3" aria-label="Loading customer" role="status">
      <Skeleton className="size-9 rounded-full" />
      <div className="flex flex-1 flex-col gap-2">
        <Skeleton className="h-3.5 w-2/3" />
        <Skeleton className="h-3 w-1/3" />
      </div>
    </div>
  ),
  chart: <ChartArea />,
  meter: (
    <div className="w-full max-w-xs">
      <Meter label="Bandwidth" value={62} valueText="62 GB of 100 GB" />
    </div>
  ),
  sparkline: <Sparkline data={[42, 48, 45, 53, 51, 58, 62, 60, 67]} aria-label="Requests rising through the day" />,
  "bar-list": (
    <BarList
      className="w-full max-w-md"
      highlight={0}
      items={[
        { name: "harbor-web", value: 182, valueText: "$182" },
        { name: "billing-api", value: 96, valueText: "$96" },
        { name: "docs", value: 41, valueText: "$41" },
      ]}
    />
  ),
  tracker: (
    <Tracker
      className="max-w-md"
      label="Last 30 checks"
      items={Array.from({ length: 30 }, (_, index) => ({
        status: index === 21 ? "error" : index === 9 ? "warning" : "ok",
        label: `Check ${index + 1}`,
      }))}
    />
  ),
  "toggle-group": (
    <ToggleGroup aria-label="Period" defaultValue={["30d"]}>
      <ToggleGroupItem value="7d">7 days</ToggleGroupItem>
      <ToggleGroupItem value="30d">30 days</ToggleGroupItem>
      <ToggleGroupItem value="90d">90 days</ToggleGroupItem>
    </ToggleGroup>
  ),
  separator: (
    <div className="w-full max-w-xs text-sm">
      <p className="font-medium">Harbor &amp; Pine</p>
      <p className="text-muted-foreground">Billing and plans</p>
      <Separator className="my-3" />
      <div className="flex h-5 items-center gap-3">
        <span>Plans</span>
        <Separator orientation="vertical" />
        <span>Invoices</span>
      </div>
    </div>
  ),
  spinner: (
    <Button variant="primary" disabled aria-busy>
      <Spinner />
      Saving
    </Button>
  ),
  "button-group": (
    <ButtonGroup aria-label="Deploy">
      <Button>Deploy</Button>
      <ButtonGroupSeparator />
      <Button size="icon" aria-label="More deploy options">
        <ChevronDownIcon />
      </Button>
    </ButtonGroup>
  ),
  "input-group": (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <InputGroup>
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
        <InputGroupInput aria-label="Search" placeholder="Search customers" />
      </InputGroup>
      <InputGroup>
        <InputGroupAddon>Rp</InputGroupAddon>
        <InputGroupInput aria-label="Price" inputMode="numeric" placeholder="0" className="text-right tabular-nums" />
      </InputGroup>
    </div>
  ),
  breadcrumb: (
    <Breadcrumb
      items={[
        { label: "Catalog", href: "/catalog" },
        { label: "Products", href: "/catalog/products" },
        { label: "Serum 30 ml" },
      ]}
    />
  ),
  pagination: <Pagination page={5} pageCount={24} href={(page) => `/products?page=${page}`} />,
  calendar: <Calendar mode="single" selected={new Date(2026, 11, 18)} defaultMonth={new Date(2026, 11, 1)} className="rounded-lg border p-3" />,
  "date-picker": (
    <div className="flex flex-wrap items-center gap-3">
      <DatePicker aria-label="Start date" locale="en" />
      <DateRangePicker aria-label="Coupon period" locale="en" />
    </div>
  ),
}

export function Demo({ name }: { name: string }) {
  return demos[name]
}
