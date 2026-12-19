"use client"

import { useState, type FormEvent, type ReactNode } from "react"
import { Form } from "@base-ui/react/form"
import { DatabaseIcon, GlobeIcon, MoreHorizontalIcon, PlusIcon, SearchIcon, ServerIcon, UserPlusIcon } from "lucide-react"

import { ExampleShell, settingsNav } from "@/components/pages/example-shell"
import { PageHeader, PageHeaderActions, PageHeaderDescription, PageHeaderHeading, PageHeaderTitle } from "@/components/blocks/page-header"
import { SettingsForm, SettingsRow, SettingsSection, useSettingsForm } from "@/components/blocks/settings-form"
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
import { Breadcrumb } from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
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
import { Empty } from "@/components/ui/empty"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Item, ItemActions, ItemContent, ItemDescription, ItemTitle } from "@/components/ui/item"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { toast, Toaster } from "@/components/ui/toast"

type Option = { value: string; label: string }

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms))

function RowSelect({ label, items, value, onChange }: { label: string; items: Option[]; value: string; onChange: (value: string) => void }) {
  return (
    <Select items={items} value={value} onValueChange={(next) => onChange(String(next))}>
      <SelectTrigger
        aria-label={label}
        className="w-auto min-w-0 shrink-0 border-transparent bg-transparent pr-1.5 text-muted-foreground hover:text-foreground data-popup-open:text-foreground"
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent align="end">
        {items.map((item) => (
          <SelectItem key={item.value} value={item.value}>
            {item.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

function Header({ title, description, actions }: { title: string; description: string; actions?: ReactNode }) {
  return (
    <PageHeader>
      <PageHeaderHeading>
        <Breadcrumb items={[{ label: "Settings", href: "/examples/settings" }, { label: title }]} />
        <PageHeaderTitle>{title}</PageHeaderTitle>
        <PageHeaderDescription>{description}</PageHeaderDescription>
      </PageHeaderHeading>
      {actions && <PageHeaderActions>{actions}</PageHeaderActions>}
    </PageHeader>
  )
}

const languages = [
  { value: "en", label: "English" },
  { value: "id", label: "Bahasa Indonesia" },
]

const timezones = [
  { value: "Asia/Jakarta", label: "Jakarta (GMT+7)" },
  { value: "Asia/Singapore", label: "Singapore (GMT+8)" },
  { value: "Europe/Berlin", label: "Berlin (GMT+1)" },
]

function General() {
  const form = useSettingsForm(
    { name: "Harbor & Pine", slug: "harbor", language: "en", timezone: "Asia/Jakarta", compact: false },
    () => wait(700)
  )

  return (
    <>
      <Header title="General" description="Workspace details, and how dates and numbers show." />
      <div className="flex flex-col gap-8">
        <SettingsForm dirty={form.dirty} saving={form.saving} error={form.error} onSave={form.save} onCancel={form.cancel}>
          <SettingsSection title="Workspace" description="Shown on invoices and in emails to your team.">
            <SettingsRow label="Name" error="Enter a workspace name.">
              <Input
                required
                className="sm:w-64"
                value={form.values.name}
                onChange={(event) => form.set("name", event.target.value)}
              />
            </SettingsRow>
            <SettingsRow label="Address" description="Old links stop working when it changes." error="Enter an address.">
              <InputGroup className="sm:w-64">
                <InputGroupAddon className="pr-0">harbor.app/</InputGroupAddon>
                <InputGroupInput
                  required
                  className="pl-0"
                  value={form.values.slug}
                  onChange={(event) => form.set("slug", event.target.value)}
                />
              </InputGroup>
            </SettingsRow>
          </SettingsSection>
          <SettingsSection title="Preferences" description="Applies to everyone in the workspace.">
            <SettingsRow label="Language">
              <RowSelect label="Language" items={languages} value={form.values.language} onChange={(value) => form.set("language", value)} />
            </SettingsRow>
            <SettingsRow label="Time zone" description="Used for deploy times and weekly summaries.">
              <RowSelect label="Time zone" items={timezones} value={form.values.timezone} onChange={(value) => form.set("timezone", value)} />
            </SettingsRow>
            <SettingsRow label="Compact tables" description="Fit more rows on screen.">
              <Switch aria-label="Compact tables" checked={form.values.compact} onCheckedChange={(checked) => form.set("compact", checked)} />
            </SettingsRow>
          </SettingsSection>
        </SettingsForm>

        <SettingsSection title="Danger zone">
          <SettingsRow label="Delete workspace" description="Removes every project, deployment and member. This cannot be undone.">
            <AlertDialog>
              <AlertDialogTrigger render={<Button variant="ghost" className="text-destructive hover:text-destructive" />}>
                Delete workspace
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete Harbor & Pine?</AlertDialogTitle>
                  <AlertDialogDescription>6 projects and 4 members lose access right away. This cannot be undone.</AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogClose render={<Button variant="ghost" />}>Keep workspace</AlertDialogClose>
                  <AlertDialogClose
                    render={<Button variant="destructive" />}
                    onClick={() => toast.add({ title: "Preview only", description: "Nothing was deleted." })}
                  >
                    Delete workspace
                  </AlertDialogClose>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </SettingsRow>
        </SettingsSection>
      </div>
    </>
  )
}

const roles = [
  { value: "owner", label: "Owner" },
  { value: "admin", label: "Admin" },
  { value: "member", label: "Member" },
]

function Members() {
  const [members, setMembers] = useState([
    { name: "Rani Wulandari", email: "rani@harbor.example", role: "owner" },
    { name: "Bima Saputra", email: "bima@harbor.example", role: "admin" },
    { name: "Sekar Ayu", email: "sekar@harbor.example", role: "member" },
    { name: "Dimas Pratama", email: "dimas@harbor.example", role: "member" },
  ])
  const [query, setQuery] = useState("")
  const [inviting, setInviting] = useState(false)
  const shown = members.filter((member) => `${member.name} ${member.email}`.toLowerCase().includes(query.trim().toLowerCase()))

  const invite = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const email = String(new FormData(event.currentTarget).get("email"))
    setMembers((list) => [...list, { name: email.split("@")[0], email, role: "member" }])
    setInviting(false)
    toast.add({ title: "Invite sent", description: `${email} can join for the next 7 days.`, type: "success" })
  }

  return (
    <>
      <Header
        title="Members"
        description="People who can open and deploy projects."
        actions={
          <Dialog open={inviting} onOpenChange={setInviting}>
            <DialogTrigger render={<Button variant="primary" />}>
              <UserPlusIcon />
              Invite member
            </DialogTrigger>
            <DialogContent>
              <Form className="grid gap-4" onSubmit={invite}>
                <DialogHeader>
                  <DialogTitle>Invite a member</DialogTitle>
                  <DialogDescription>They join as a member. Change the role after they accept.</DialogDescription>
                </DialogHeader>
                <Field>
                  <FieldLabel>Work email</FieldLabel>
                  <Input name="email" type="email" required autoFocus placeholder="name@harbor.example" />
                  <FieldError match="valueMissing">Enter their work email.</FieldError>
                  <FieldError match="typeMismatch">Enter an email such as name@harbor.example.</FieldError>
                </Field>
                <DialogFooter>
                  <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
                  <Button type="submit" variant="primary">Send invite</Button>
                </DialogFooter>
              </Form>
            </DialogContent>
          </Dialog>
        }
      />
      <InputGroup className="mb-4">
        <InputGroupAddon>
          <SearchIcon aria-hidden />
        </InputGroupAddon>
        <InputGroupInput
          type="search"
          aria-label="Search members"
          placeholder="Search by name or email"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </InputGroup>
      <Card variant="framed">
        <CardContent role={shown.length ? "list" : undefined}>
          {shown.length ? (
            shown.map((member) => (
              <Item key={member.email} role="listitem" className="flex-nowrap">
                <Avatar className="size-7 text-xs">
                  <AvatarFallback>{initials(member.name)}</AvatarFallback>
                </Avatar>
                <ItemContent>
                  <ItemTitle>{member.name}</ItemTitle>
                  <ItemDescription className="truncate">{member.email}</ItemDescription>
                </ItemContent>
                <RowSelect
                  label={`Role of ${member.name}`}
                  items={roles}
                  value={member.role}
                  onChange={(role) => {
                    setMembers((list) => list.map((item) => (item.email === member.email ? { ...item, role } : item)))
                    toast.add({ title: `${member.name} is now ${roles.find((item) => item.value === role)?.label}`, type: "success" })
                  }}
                />
                <DropdownMenu>
                  <DropdownMenuTrigger render={<Button variant="ghost" size="icon" aria-label={`Actions for ${member.name}`} />}>
                    <MoreHorizontalIcon />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem
                      variant="destructive"
                      disabled={member.role === "owner"}
                      onClick={() => {
                        setMembers((list) => list.filter((item) => item.email !== member.email))
                        toast.add({ title: `${member.name} was removed` })
                      }}
                    >
                      Remove from workspace
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </Item>
            ))
          ) : (
            <Empty
              className="border-0 py-10"
              title={`No member matches “${query}”`}
              description="Check the spelling, or invite them."
              action={<Button onClick={() => setInviting(true)}>Invite member</Button>}
            />
          )}
        </CardContent>
      </Card>
    </>
  )
}

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format

const usage = [
  {
    title: "Servers",
    icon: ServerIcon,
    rows: [
      { name: "storefront-web", detail: "171 hours at $0.018 per hour", spent: 3.05, forecast: 3.06 },
      { name: "storefront-worker", detail: "173 hours at $0.043 per hour", spent: 7.47, forecast: 7.47 },
      { name: "analytics-db-proxy", detail: "274 hours at $0.039 per hour", spent: 10.6, forecast: 44.34 },
    ],
  },
  {
    title: "Bandwidth",
    icon: GlobeIcon,
    rows: [{ name: "Outbound transfer", detail: "32.4 GB of 100 GB included", spent: 0, forecast: 0 }],
  },
]

function Amount({ spent, forecast }: { spent: number; forecast: number }) {
  return (
    <div className="text-right tabular-nums">
      <p className="font-medium">{usd(spent)}</p>
      <p className="text-xs text-muted-foreground">{usd(forecast)} forecast</p>
    </div>
  )
}

const sum = (rows: { spent: number; forecast: number }[]) =>
  rows.reduce((total, row) => ({ spent: total.spent + row.spent, forecast: total.forecast + row.forecast }), { spent: 0, forecast: 0 })

function Usage() {
  const total = sum(usage.flatMap((group) => group.rows))

  return (
    <>
      <Header
        title="Usage"
        description="1 Dec to 31 Dec. Billed on 1 Jan."
        actions={
          <Button variant="outline" onClick={() => toast.add({ title: "Preview only", description: "There are no invoices yet." })}>
            View invoices
          </Button>
        }
      />
      <div className="flex flex-col gap-6">
        <Card variant="framed">
          <CardHeader>
            <CardTitle>Total this month</CardTitle>
            <CardDescription>Across every project in the workspace.</CardDescription>
            <CardAction>
              <Amount {...total} />
            </CardAction>
          </CardHeader>
        </Card>

        {usage.map((group) => (
          <Card key={group.title} variant="framed">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <group.icon className="size-4 text-muted-foreground" />
                {group.title}
              </CardTitle>
              <CardAction>
                <Amount {...sum(group.rows)} />
              </CardAction>
            </CardHeader>
            <CardContent role="list">
              {group.rows.map((row) => (
                <Item key={row.name} role="listitem">
                  <ItemContent className="flex-row flex-wrap items-baseline gap-x-2">
                    <ItemTitle>{row.name}</ItemTitle>
                    <ItemDescription className="text-sm">{row.detail}</ItemDescription>
                  </ItemContent>
                  <ItemActions>
                    <Amount spent={row.spent} forecast={row.forecast} />
                  </ItemActions>
                </Item>
              ))}
            </CardContent>
          </Card>
        ))}

        <Card variant="framed">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DatabaseIcon className="size-4 text-muted-foreground" />
              Databases
            </CardTitle>
            <CardDescription>Managed clusters, backed up every night.</CardDescription>
            <CardAction>
              <Button variant="outline" size="sm" onClick={() => toast.add({ title: "Preview only", description: "No cluster was created." })}>
                <PlusIcon />
                New cluster
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent>
            <Empty className="border-0 py-10" title="No database clusters yet" description="Create one to keep data next to your servers." />
          </CardContent>
        </Card>
      </div>
    </>
  )
}

const alerts = [
  { key: "deployFailed", label: "A deploy fails", description: "With the last 50 log lines." },
  { key: "deployReady", label: "A deploy is ready", description: "Only for production." },
  { key: "mentions", label: "Someone mentions you", description: "In comments on deploys." },
  { key: "weeklySummary", label: "Weekly summary", description: "Traffic, errors and spend, every Monday." },
] as const

function Notifications() {
  const form = useSettingsForm({ deployFailed: true, deployReady: false, mentions: true, weeklySummary: true }, () => wait(700))

  return (
    <>
      <Header title="Notifications" description="Emails we send to rani@harbor.example." />
      <SettingsForm dirty={form.dirty} saving={form.saving} error={form.error} onSave={form.save} onCancel={form.cancel}>
        <SettingsSection>
          {alerts.map((alert) => (
            <SettingsRow key={alert.key} label={alert.label} description={alert.description}>
              <Switch
                aria-label={alert.label}
                checked={form.values[alert.key]}
                onCheckedChange={(checked) => form.set(alert.key, checked)}
              />
            </SettingsRow>
          ))}
        </SettingsSection>
      </SettingsForm>
    </>
  )
}

function SettingsSample({ section }: { section: string }) {
  return (
    <>
      {section === "members" ? <Members /> : section === "usage" ? <Usage /> : section === "notifications" ? <Notifications /> : <General />}
      <Toaster />
    </>
  )
}

/** `section` is the sub-page: general, members, usage or notifications. */
export function SettingsPage({ section = "general" }: { section?: string }) {
  return (
    <ExampleShell subNav={settingsNav}>
      <div className="max-w-2xl">
        <SettingsSample section={section} />
      </div>
    </ExampleShell>
  )
}
