"use client"

import { useState, type FormEvent } from "react"
import { MoreHorizontalIcon, PlusIcon, SearchIcon } from "lucide-react"

import { AppLink, useNavigate } from "@/lib/ui-router"
import { PageHeader, PageHeaderActions, PageHeaderDescription, PageHeaderHeading, PageHeaderTitle } from "@/components/blocks/page-header"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Breadcrumb } from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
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
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Empty } from "@/components/ui/empty"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Form } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Pagination } from "@/components/ui/pagination"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { toast, Toaster } from "@/components/ui/toast"

import { ExampleShell } from "@/components/pages/example-shell"

type Status = "running" | "paused" | "archived"
type Project = { name: string; region: string; branch: string; status: Status; updated: string }

const regions = [
  { value: "Singapore", label: "Singapore" },
  { value: "Frankfurt", label: "Frankfurt" },
  { value: "North Virginia", label: "North Virginia" },
]

const seed: Project[] = [
  { name: "storefront", region: "Singapore", branch: "main", status: "running", updated: "12m ago" },
  { name: "billing-worker", region: "Frankfurt", branch: "main", status: "running", updated: "2h ago" },
  { name: "image-service", region: "Singapore", branch: "release/2.4", status: "running", updated: "1d ago" },
  { name: "admin-portal", region: "North Virginia", branch: "main", status: "paused", updated: "3d ago" },
  { name: "search-indexer", region: "Frankfurt", branch: "main", status: "running", updated: "5d ago" },
  { name: "docs-site", region: "Frankfurt", branch: "main", status: "running", updated: "1w ago" },
  { name: "mobile-api", region: "Singapore", branch: "main", status: "running", updated: "2w ago" },
  { name: "analytics-etl", region: "North Virginia", branch: "main", status: "paused", updated: "3w ago" },
  { name: "holiday-landing", region: "Singapore", branch: "main", status: "archived", updated: "2mo ago" },
]

const pageSize = 5

const badge = {
  running: { label: "Running", variant: "success" },
  paused: { label: "Paused", variant: "warning" },
  archived: { label: "Archived", variant: "secondary" },
} as const

const views = [
  { value: "all", label: "All", match: (project: Project) => project.status !== "archived" },
  { value: "running", label: "Running", match: (project: Project) => project.status === "running" },
  { value: "archived", label: "Archived", match: (project: Project) => project.status === "archived" },
]

function projectsHref(view: string, page = 1) {
  const params = new URLSearchParams()
  if (view !== "all") params.set("status", view)
  if (page > 1) params.set("page", String(page))
  return params.size ? `/examples/projects?${params}` : "/examples/projects"
}

function Projects({ page, view }: { page: number; view: string }) {
  const navigate = useNavigate()
  const [projects, setProjects] = useState(seed)
  const [query, setQuery] = useState("")
  const [creating, setCreating] = useState(false)
  const found = projects.filter((project) => project.name.includes(query.trim().toLowerCase()))

  const update = (name: string, status: Status) => {
    setProjects((list) => list.map((project) => (project.name === name ? { ...project, status } : project)))
    toast.add({ title: `${name} ${status === "archived" ? "archived" : "restored"}`, type: "success" })
  }

  const create = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get("name")).trim().toLowerCase().replace(/\s+/g, "-")
    if (projects.some((project) => project.name === name)) {
      toast.add({ title: "That name is taken", description: "Pick another name for the project.", type: "error" })
      return
    }
    setProjects((list) => [
      { name, region: String(data.get("region")), branch: "main", status: "running", updated: "just now" },
      ...list,
    ])
    setCreating(false)
    toast.add({ title: `${name} created`, description: "The first deploy starts in a moment.", type: "success" })
  }

  return (
    <>
      <PageHeader>
        <PageHeaderHeading>
          <Breadcrumb items={[{ label: "Harbor & Pine", href: "/examples/dashboard" }, { label: "Projects" }]} />
          <PageHeaderTitle>Projects</PageHeaderTitle>
          <PageHeaderDescription>Every app in Harbor & Pine, with where it runs.</PageHeaderDescription>
        </PageHeaderHeading>
        <PageHeaderActions>
          <Dialog open={creating} onOpenChange={setCreating}>
            <DialogTrigger render={<Button variant="primary" />}>
              <PlusIcon />
              New project
            </DialogTrigger>
            <DialogContent>
              <Form onSubmit={create}>
                <DialogHeader>
                  <DialogTitle>New project</DialogTitle>
                  <DialogDescription>It deploys from the main branch of the repository you connect next.</DialogDescription>
                </DialogHeader>
                <Field>
                  <FieldLabel>Name</FieldLabel>
                  <Input name="name" required autoFocus placeholder="checkout-api" pattern="[A-Za-z0-9 \-]+" />
                  <FieldError match="valueMissing">Enter a project name.</FieldError>
                  <FieldError match="patternMismatch">Use letters, numbers, spaces and dashes.</FieldError>
                </Field>
                <div className="grid gap-1.5 text-sm font-medium">
                  <span id="region-label">Region</span>
                  <Select name="region" items={regions} defaultValue="Singapore">
                    <SelectTrigger aria-labelledby="region-label" className="w-full">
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
                </div>
                <label className="flex items-center gap-2.5 text-sm text-muted-foreground">
                  <Switch name="autoDeploy" defaultChecked />
                  Deploy every push to main
                </label>
                <DialogFooter>
                  <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
                  <Button type="submit" variant="primary">Create project</Button>
                </DialogFooter>
              </Form>
            </DialogContent>
          </Dialog>
        </PageHeaderActions>
      </PageHeader>

      <Tabs value={view} onValueChange={(next) => navigate(projectsHref(String(next)), { preserveScroll: true })}>
        <div className="flex flex-wrap items-center gap-2">
          <InputGroup className="sm:w-64">
            <InputGroupAddon>
              <SearchIcon aria-hidden />
            </InputGroupAddon>
            <InputGroupInput
              type="search"
              aria-label="Search projects"
              placeholder="Search projects"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                if (page > 1) navigate(projectsHref(view), { preserveScroll: true })
              }}
            />
          </InputGroup>
          <TabsList aria-label="Project status" className="sm:ml-auto">
            {views.map((view) => (
              <TabsTrigger key={view.value} value={view.value}>
                {view.label}
                <span className="text-xs text-muted-foreground tabular-nums">{found.filter(view.match).length}</span>
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
        {views.map((tab) => (
          <TabsContent key={tab.value} value={tab.value}>
            <ProjectList
              projects={found.filter(tab.match)}
              page={page}
              pageHref={(to) => projectsHref(tab.value, to)}
              query={query}
              view={tab.label}
              onClear={() => setQuery("")}
              onStatus={update}
            />
          </TabsContent>
        ))}
      </Tabs>
      <Toaster />
    </>
  )
}

function ProjectList({
  projects,
  page: requested,
  pageHref,
  query,
  view,
  onClear,
  onStatus,
}: {
  projects: Project[]
  page: number
  pageHref: (page: number) => string
  query: string
  view: string
  onClear: () => void
  onStatus: (name: string, status: Status) => void
}) {
  if (!projects.length)
    return (
      <Empty
        icon={<SearchIcon />}
        title={query ? `No project matches “${query}”` : view === "All" ? "No projects yet" : `No ${view.toLowerCase()} projects`}
        description={query ? "Check the spelling or search another name." : "Projects show up here when they reach this status."}
        action={query && <Button onClick={onClear}>Clear search</Button>}
      />
    )

  const pageCount = Math.ceil(projects.length / pageSize)
  const page = Math.min(requested, pageCount)
  const start = (page - 1) * pageSize
  const shown = projects.slice(start, start + pageSize)

  return (
    <div className="flex flex-col gap-3">
      <ul className="divide-y overflow-hidden rounded-lg border bg-card">
        {shown.map((project) => (
          <li
            key={project.name}
            className="group relative flex min-h-13 items-center gap-3 px-3 transition-colors duration-150 hover:bg-hover hover:duration-0"
          >
            <Avatar className="size-7 rounded-md text-xs">
              <AvatarFallback>{project.name.charAt(0).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1 py-2">
              <AppLink
                href="/examples/dashboard"
                className="block truncate font-medium outline-none after:absolute after:inset-0 focus-visible:after:rounded-sm focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-ring"
              >
                {project.name}
              </AppLink>
              <p className="truncate text-xs text-muted-foreground">
                {project.region} · {project.branch}
              </p>
            </div>
            <Badge variant={badge[project.status].variant}>{badge[project.status].label}</Badge>
            <span className="hidden w-16 text-right text-xs text-muted-foreground tabular-nums transition-opacity duration-150 sm:block pointer-fine:opacity-0 pointer-fine:group-focus-within:opacity-100 pointer-fine:group-hover:opacity-100">
              {project.updated}
            </span>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={`Actions for ${project.name}`}
                    className="relative z-10 pointer-fine:opacity-0 pointer-fine:group-focus-within:opacity-100 pointer-fine:group-hover:opacity-100 pointer-fine:data-popup-open:opacity-100"
                  />
                }
              >
                <MoreHorizontalIcon />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuGroup>
                  <DropdownMenuItem onClick={() => toast.add({ title: `Redeploying ${project.name}` })}>Redeploy</DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => navigator.clipboard?.writeText(project.name).then(() => toast.add({ title: "Name copied" }))}
                  >
                    Copy name
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                {project.status === "archived" ? (
                  <DropdownMenuItem onClick={() => onStatus(project.name, "running")}>Restore</DropdownMenuItem>
                ) : (
                  <DropdownMenuItem variant="destructive" onClick={() => onStatus(project.name, "archived")}>
                    Archive
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground tabular-nums">
          {start + 1}–{start + shown.length} of {projects.length}
        </p>
        <Pagination compact page={page} pageCount={pageCount} href={pageHref} preserveScroll />
      </div>
    </div>
  )
}

export function ProjectsPage({ page, status }: { page?: number; status?: string }) {
  return (
    <ExampleShell>
      <Projects page={Math.max(1, Math.trunc(page ?? 1) || 1)} view={views.find((view) => view.value === status)?.value ?? "all"} />
    </ExampleShell>
  )
}
