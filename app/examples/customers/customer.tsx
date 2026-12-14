"use client"

import { useEffect, useState, type FormEvent } from "react"
import {
  ChartColumnIcon,
  FilterIcon,
  LayoutDashboardIcon,
  LogOutIcon,
  MoreHorizontalIcon,
  PackageIcon,
  PlusIcon,
  ReceiptIcon,
  SettingsIcon,
  StickyNoteIcon,
  Trash2Icon,
  UsersIcon,
} from "lucide-react"

import { AppLink } from "@/lib/ui-router"
import { SidebarShell } from "@/registry/blocks/sidebar-shell"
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
import { Avatar, AvatarFallback, initials } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox, CheckboxGroup } from "@/components/ui/checkbox"
import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox"
import { DescriptionItem, DescriptionList } from "@/components/ui/description-list"
import { Item, ItemActions, ItemContent } from "@/components/ui/item"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLinkItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Empty } from "@/components/ui/empty"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { Popover, PopoverClose, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from "@/components/ui/popover"
import { Skeleton } from "@/components/ui/skeleton"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { toast, Toaster } from "@/components/ui/toast"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

import { CloudLogo } from "../../(docs)/logo"
import { ThemeToggle } from "../../theme-toggle"

const nav = [
  { items: [{ label: "Dashboard", href: "/examples/dashboard", icon: <LayoutDashboardIcon /> }] },
  {
    label: "Sales",
    items: [
      { label: "Customers", href: "/examples/customers", icon: <UsersIcon />, badge: 128 },
      { label: "Invoices", href: "/blocks/data-table", icon: <ReceiptIcon />, badge: 12 },
      { label: "Products", href: "/examples/projects", icon: <PackageIcon /> },
    ],
  },
  { label: "Insights", items: [{ label: "Reports", href: "/examples/dashboard?view=reports", icon: <ChartColumnIcon /> }] },
  { items: [{ label: "Settings", href: "/examples/settings", icon: <SettingsIcon /> }] },
]

const managers = [
  { value: "rani", label: "Rani Wulandari" },
  { value: "bima", label: "Bima Saputra" },
  { value: "sekar", label: "Sekar Ayu" },
  { value: "dimas", label: "Dimas Pratama" },
  { value: "ayu", label: "Ayu Lestari" },
]

type Invoice = { id: string; issued: string; status: "paid" | "due" | "overdue"; amount: number }

const invoices: Invoice[] = [
  { id: "INV-0151", issued: "2 Dec", status: "overdue", amount: 4970.25 },
  { id: "INV-0148", issued: "18 Nov", status: "due", amount: 1250 },
  { id: "INV-0139", issued: "3 Nov", status: "paid", amount: 3120.5 },
  { id: "INV-0127", issued: "14 Oct", status: "paid", amount: 880 },
]

const status = {
  paid: { label: "Paid", variant: "success" },
  due: { label: "Due", variant: "warning" },
  overdue: { label: "Overdue", variant: "destructive" },
} as const

const recent = [
  { who: "Bima Saputra", what: "sent a reminder for INV-0151", when: "2d" },
  { who: "Nadia Rahma", what: "paid INV-0139", when: "3w" },
  { who: "Rani Wulandari", what: "changed terms to Net 30", when: "2mo" },
]

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" })

const revenue = { "30d": [6120.5, "+8%"], "90d": [10220.75, "+14%"], "1y": [38410, "+31%"] } as const

function Overview() {
  const [period, setPeriod] = useState<keyof typeof revenue>("90d")
  const [manager, setManager] = useState<(typeof managers)[number] | null>(managers[1])
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 900)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_18rem]">
      <section aria-labelledby="details" className="flex flex-col gap-3">
        <h2 id="details" className="text-sm font-semibold">
          Details
        </h2>
        <DescriptionList>
          <DescriptionItem label="Contact">Nadia Rahma, finance lead</DescriptionItem>
          <DescriptionItem label="Email">billing@oru.example</DescriptionItem>
          <DescriptionItem label="Phone">+62 21 555 0142</DescriptionItem>
          <DescriptionItem label="Address">Jl. Kemang Raya 12, Jakarta Selatan</DescriptionItem>
          <DescriptionItem label="Payment terms">Net 30</DescriptionItem>
          <DescriptionItem label="Account manager">
            <Combobox
              items={managers}
              value={manager}
              onValueChange={(next) => {
                setManager(next)
                if (next) toast.add({ title: `${next.label} now manages Oru Studio`, type: "success" })
              }}
            >
              <ComboboxInput aria-label="Account manager" placeholder="Assign someone" className="max-w-60" />
              <ComboboxContent>
                <ComboboxEmpty>No one by that name.</ComboboxEmpty>
                <ComboboxList>
                  {(item: (typeof managers)[number]) => (
                    <ComboboxItem key={item.value} value={item}>
                      <Avatar className="size-5 text-[9px]">
                        <AvatarFallback>{initials(item.label)}</AvatarFallback>
                      </Avatar>
                      {item.label}
                    </ComboboxItem>
                  )}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
          </DescriptionItem>
        </DescriptionList>
      </section>

      <div className="flex flex-col gap-4">
        <Card className="gap-2">
          <CardHeader>
            <CardDescription>Revenue</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <p className="flex items-baseline justify-between tabular-nums">
              <span className="text-2xl font-semibold tracking-tight">{money.format(revenue[period][0])}</span>
              <span className="text-xs text-muted-foreground">{revenue[period][1]}</span>
            </p>
            <ToggleGroup
              aria-label="Period"
              value={[period]}
              onValueChange={(value) => value[0] && setPeriod(value[0] as keyof typeof revenue)}
              className="w-full *:flex-1"
            >
              <ToggleGroupItem value="30d">30 days</ToggleGroupItem>
              <ToggleGroupItem value="90d">90 days</ToggleGroupItem>
              <ToggleGroupItem value="1y">1 year</ToggleGroupItem>
            </ToggleGroup>
          </CardContent>
        </Card>
        <Card variant="framed">
          <CardHeader>
            <CardTitle>Recent activity</CardTitle>
          </CardHeader>
          <CardContent role={loading ? undefined : "list"}>
            {loading ? (
              <div role="status" aria-label="Loading activity" className="flex flex-col gap-3 px-4 py-3">
                {[0, 1, 2].map((row) => (
                  <div key={row} className="flex items-center gap-2.5">
                    <Skeleton className="size-6 rounded-full" />
                    <Skeleton className="h-3 flex-1" />
                  </div>
                ))}
              </div>
            ) : (
              recent.map((event) => (
                <Item key={event.what} role="listitem" className="flex-nowrap text-xs">
                  <Avatar className="size-6 text-[10px]">
                    <AvatarFallback>{initials(event.who)}</AvatarFallback>
                  </Avatar>
                  <ItemContent className="basis-auto">
                    <p className="text-muted-foreground">
                      <span className="font-medium text-foreground">{event.who}</span> {event.what}
                    </p>
                  </ItemContent>
                  <ItemActions className="text-muted-foreground">{event.when}</ItemActions>
                </Item>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function Invoices() {
  const [filter, setFilter] = useState<string[]>(["paid", "due", "overdue"])
  const [selected, setSelected] = useState<string[]>([])
  const shown = invoices.filter((invoice) => filter.includes(invoice.status))
  const all = shown.length > 0 && shown.every((invoice) => selected.includes(invoice.id))
  const some = !all && shown.some((invoice) => selected.includes(invoice.id))

  return (
    <div className="flex flex-col gap-3">
      <div className="flex min-h-8 flex-wrap items-center justify-between gap-2">
        {selected.length ? (
          <div className="flex items-center gap-2 text-sm">
            <span className="tabular-nums">{selected.length} selected</span>
            <Button
              variant="outline"
              onClick={() => {
                toast.add({ title: `Reminder sent for ${selected.length} invoice${selected.length > 1 ? "s" : ""}`, type: "success" })
                setSelected([])
              }}
            >
              Send reminder
            </Button>
            <Button variant="ghost" onClick={() => setSelected([])}>
              Clear
            </Button>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            {shown.length} of {invoices.length} invoices
          </p>
        )}
        <Popover>
          <PopoverTrigger render={<Button variant="outline" />}>
            <FilterIcon />
            Status
            {filter.length < 3 && <span className="text-xs text-muted-foreground tabular-nums">{filter.length}</span>}
          </PopoverTrigger>
          <PopoverContent align="end" className="w-60">
            <div className="flex flex-col gap-0.5">
              <PopoverTitle>Show invoices that are</PopoverTitle>
              <PopoverDescription>Pick one or more.</PopoverDescription>
            </div>
            <CheckboxGroup aria-label="Status" value={filter} onValueChange={setFilter} className="gap-2">
              {Object.entries(status).map(([value, item]) => (
                <label key={value} className="flex items-center gap-2.5">
                  <Checkbox value={value} />
                  {item.label}
                </label>
              ))}
            </CheckboxGroup>
            <div className="flex justify-end gap-1.5 border-t pt-3">
              <Button variant="ghost" onClick={() => setFilter(["paid", "due", "overdue"])}>
                Reset
              </Button>
              <PopoverClose render={<Button />}>Done</PopoverClose>
            </div>
          </PopoverContent>
        </Popover>
      </div>

      {shown.length ? (
        <div className="overflow-hidden rounded-lg border bg-card">
          <Table aria-label="Invoices for Oru Studio">
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="w-10">
                  <Checkbox
                    aria-label="Select all invoices"
                    checked={all}
                    indeterminate={some}
                    onCheckedChange={(checked) => setSelected(checked ? shown.map((invoice) => invoice.id) : [])}
                  />
                </TableHead>
                <TableHead>Invoice</TableHead>
                <TableHead>Issued</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {shown.map((invoice) => {
                const checked = selected.includes(invoice.id)
                return (
                  <TableRow key={invoice.id} data-state={checked ? "selected" : undefined}>
                    <TableCell>
                      <Checkbox
                        aria-label={`Select ${invoice.id}`}
                        checked={checked}
                        onCheckedChange={(next) =>
                          setSelected((list) => (next ? [...list, invoice.id] : list.filter((id) => id !== invoice.id)))
                        }
                      />
                    </TableCell>
                    <TableCell className="font-medium">{invoice.id}</TableCell>
                    <TableCell className="text-muted-foreground">{invoice.issued}</TableCell>
                    <TableCell>
                      <Badge variant={status[invoice.status].variant}>{status[invoice.status].label}</Badge>
                    </TableCell>
                    <TableCell className="text-right">{money.format(invoice.amount)}</TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </div>
      ) : (
        <Empty
          icon={<ReceiptIcon />}
          title="No invoice matches this filter"
          description="Pick another status to see more."
          action={
            <Button variant="outline" onClick={() => setFilter(["paid", "due", "overdue"])}>
              Show all invoices
            </Button>
          }
        />
      )}
    </div>
  )
}

type Note = { id: number; author: string; text: string; when: string }

function Notes() {
  const [notes, setNotes] = useState<Note[]>([
    { id: 1, author: "Bima Saputra", text: "Prefers invoices in English and Bahasa. Send both PDFs.", when: "3 weeks ago" },
  ])
  const [draft, setDraft] = useState("")
  const [tried, setTried] = useState(false)
  const empty = !draft.trim()

  const add = (event: FormEvent) => {
    event.preventDefault()
    setTried(true)
    if (empty) return
    setNotes((list) => [{ id: Date.now(), author: "Rani Wulandari", text: draft.trim(), when: "just now" }, ...list])
    setDraft("")
    setTried(false)
  }

  return (
    <div className="flex flex-col gap-6">
      <form onSubmit={add} noValidate className="flex flex-col gap-3">
        <Field invalid={tried && empty}>
          <FieldLabel>New note</FieldLabel>
          <Textarea
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="What should the next person know about this customer?"
          />
          <FieldDescription>Only your team sees notes.</FieldDescription>
          <FieldError match={tried && empty}>Write something before adding the note.</FieldError>
        </Field>
        <Button type="submit" className="self-end">
          Add note
        </Button>
      </form>

      {notes.length ? (
        <ul className="flex flex-col divide-y overflow-hidden rounded-lg border bg-card">
          {notes.map((note) => (
            <li key={note.id} className="flex items-start gap-3 px-4 py-3">
              <Avatar className="size-6 text-[10px]">
                <AvatarFallback>{initials(note.author)}</AvatarFallback>
              </Avatar>
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <p className="text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">{note.author}</span> · {note.when}
                </p>
                <p className="text-sm whitespace-pre-line">{note.text}</p>
              </div>
              <AlertDialog>
                <AlertDialogTrigger render={<Button variant="ghost" size="icon-sm" aria-label="Delete note" />}>
                  <Trash2Icon />
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Delete this note?</AlertDialogTitle>
                    <AlertDialogDescription>Your team will no longer see it. This cannot be undone.</AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogClose render={<Button variant="ghost" />}>Keep note</AlertDialogClose>
                    <AlertDialogClose
                      render={<Button variant="destructive" />}
                      onClick={() => setNotes((list) => list.filter((item) => item.id !== note.id))}
                    >
                      Delete note
                    </AlertDialogClose>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </li>
          ))}
        </ul>
      ) : (
        <Empty icon={<StickyNoteIcon />} title="No notes yet" description="Notes help the next person pick up where you left off." />
      )}
    </div>
  )
}

export function Customer() {
  return (
    <SidebarShell
      brand={
        <AppLink href="/examples/dashboard" className="flex items-center gap-2 rounded-md px-1.5 py-1 text-sm font-semibold outline-none hover:bg-hover focus-visible:outline-2 focus-visible:outline-ring">
          <CloudLogo size={18} />
          Ledger
        </AppLink>
      }
      nav={nav}
      footer={
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant="ghost" className="h-auto w-full justify-start gap-2.5 p-1.5 text-left font-normal data-popup-open:bg-pressed" />
            }
          >
            <Avatar className="size-7">
              <AvatarFallback>{initials("Rani Wulandari")}</AvatarFallback>
            </Avatar>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="truncate text-sm font-medium">Rani Wulandari</span>
              <span className="truncate text-xs text-muted-foreground">rani@harbor.example</span>
            </span>
          </DropdownMenuTrigger>
          <DropdownMenuContent side="top" className="w-(--anchor-width)">
            <DropdownMenuLinkItem render={<AppLink href="/examples/settings/notifications" />}>
              <SettingsIcon />
              Preferences
            </DropdownMenuLinkItem>
            <DropdownMenuLinkItem render={<AppLink href="/examples/sign-in" />}>
              <LogOutIcon />
              Sign out
            </DropdownMenuLinkItem>
          </DropdownMenuContent>
        </DropdownMenu>
      }
      breadcrumbs={[{ label: "Customers", href: "/examples/customers" }, { label: "Oru Studio" }]}
      actions={
        <>
          <ThemeToggle />
          <Button variant="primary" onClick={() => toast.add({ title: "Draft invoice created", type: "success" })}>
            <PlusIcon />
            <span className="max-sm:sr-only">New invoice</span>
          </Button>
        </>
      }
    >
      <header className="mb-6 flex flex-wrap items-center gap-3">
        <Avatar className="size-10 rounded-lg text-sm">
          <AvatarFallback>{initials("Oru Studio")}</AvatarFallback>
        </Avatar>
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-semibold tracking-tight">Oru Studio</h1>
            <Badge variant="success">Active</Badge>
          </div>
          <p className="text-sm text-muted-foreground">Customer since March 2024 · Jakarta</p>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="ghost" size="icon" aria-label="Customer actions" />}>
            <MoreHorizontalIcon />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => toast.add({ title: "Statement sent to billing@oru.example" })}>Send statement</DropdownMenuItem>
            <DropdownMenuItem variant="destructive" onClick={() => toast.add({ title: "Preview only", description: "Nothing was archived." })}>
              Archive customer
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </header>

      <Alert variant="warning" className="mb-6">
        <AlertTitle>INV-0151 is 12 days overdue</AlertTitle>
        <AlertDescription>
          {money.format(4970.25)} was due on 2 December.{" "}
          <AppLink href="/blocks/data-table?status=overdue" className={buttonVariants({ variant: "link", className: "h-auto text-xs" })}>
            Open overdue invoices
          </AppLink>
        </AlertDescription>
      </Alert>

      <Tabs defaultValue="overview">
        <TabsList aria-label="Customer">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="invoices">
            Invoices
            <span className="text-xs text-muted-foreground tabular-nums">{invoices.length}</span>
          </TabsTrigger>
          <TabsTrigger value="notes">Notes</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" keepMounted>
          <Overview />
        </TabsContent>
        <TabsContent value="invoices" keepMounted>
          <Invoices />
        </TabsContent>
        <TabsContent value="notes" keepMounted>
          <Notes />
        </TabsContent>
      </Tabs>
      <Toaster />
    </SidebarShell>
  )
}
