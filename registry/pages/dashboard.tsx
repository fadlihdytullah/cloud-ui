import { RocketIcon } from "lucide-react"

import { AppLink } from "@/lib/ui-router"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { PageHeader, PageHeaderActions, PageHeaderDescription, PageHeaderHeading, PageHeaderTitle } from "@/components/blocks/page-header"
import { Badge } from "@/components/ui/badge"
import { Breadcrumb } from "@/components/ui/breadcrumb"
import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Item, ItemActions, ItemContent } from "@/components/ui/item"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

import { ExampleShell } from "@/components/pages/example-shell"

const stats = [
  { label: "Requests", value: "1.28M", note: "+12% from last week" },
  { label: "Error rate", value: "0.04%", note: "Under the 0.1% budget" },
  { label: "p95 latency", value: "182 ms", note: "9 ms faster than last week" },
]

const usage = { used: 32.4, limit: 100 }

const deployments = [
  { id: "d_482", commit: "Cache product images at the edge", sha: "8f3a2c1", branch: "main", status: "Ready", age: "12m" },
  { id: "d_481", commit: "Fix VAT rounding on invoices", sha: "41be907", branch: "main", status: "Ready", age: "2h" },
  { id: "d_480", commit: "Try the new checkout copy", sha: "c09d4e2", branch: "copy-test", status: "Building", age: "3h" },
  { id: "d_479", commit: "Bump image service to 2.4", sha: "77a1f03", branch: "main", status: "Failed", age: "1d" },
] as const

const statusBadge = { Ready: "success", Building: "warning", Failed: "destructive" } as const

const activity = [
  { who: "Rani", what: "promoted deploy 8f3a2c1 to production", when: "12m" },
  { who: "Bima", what: "added the domain shop.harbor.example", when: "1h" },
  { who: "Sekar", what: "raised the memory limit to 1 GB", when: "1d" },
  { who: "Rani", what: "invited dimas@harbor.example", when: "2d" },
]

export function DashboardPage() {
  return (
    <ExampleShell>
      <PageHeader>
        <PageHeaderHeading>
          <Breadcrumb items={[{ label: "Projects", href: "/examples/projects" }, { label: "storefront" }]} />
          <PageHeaderTitle>Overview</PageHeaderTitle>
          <PageHeaderDescription>Singapore · 2 instances</PageHeaderDescription>
        </PageHeaderHeading>
        <PageHeaderActions>
          <AppLink href="/examples/projects" className={buttonVariants({ variant: "ghost" })}>
            All projects
          </AppLink>
          <Button variant="primary">
            <RocketIcon />
            Deploy
          </Button>
        </PageHeaderActions>
      </PageHeader>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="gap-1">
            <CardHeader>
              <CardDescription>{stat.label}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-1">
              <p className="text-2xl font-semibold tracking-tight tabular-nums">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.note}</p>
            </CardContent>
          </Card>
        ))}
        <Card className="gap-1">
          <CardHeader>
            <CardDescription>Bandwidth this month</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            <p className="flex items-baseline justify-between gap-2 tabular-nums">
              <span className="text-2xl font-semibold tracking-tight">{usage.used} GB</span>
              <span className="text-xs text-muted-foreground">of {usage.limit} GB</span>
            </p>
            <div
              role="progressbar"
              aria-label="Bandwidth used"
              aria-valuenow={usage.used}
              aria-valuemax={usage.limit}
              className="h-1 overflow-hidden rounded-full bg-muted"
            >
              <div className="h-full rounded-full bg-foreground" style={{ width: `${(usage.used / usage.limit) * 100}%` }} />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card variant="framed" role="region" aria-labelledby="deploys" className="self-start lg:col-span-2">
          <CardHeader>
            <CardTitle id="deploys">Recent deployments</CardTitle>
          </CardHeader>
          <CardContent>
              <Table aria-labelledby="deploys">
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead>Commit</TableHead>
                    <TableHead>Branch</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Age</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {deployments.map((deploy) => (
                    <TableRow key={deploy.id}>
                      <TableCell className="max-w-64">
                        <p className="truncate font-medium">{deploy.commit}</p>
                        <p className="font-mono text-xs text-muted-foreground">{deploy.sha}</p>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{deploy.branch}</TableCell>
                      <TableCell>
                        <Badge variant={statusBadge[deploy.status]}>{deploy.status}</Badge>
                      </TableCell>
                      <TableCell className="text-right text-muted-foreground">{deploy.age}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
          </CardContent>
        </Card>

        <Card variant="framed" role="region" aria-labelledby="activity" className="self-start">
          <CardHeader>
            <CardTitle id="activity">
              Activity
            </CardTitle>
          </CardHeader>
          <CardContent role="list">
            {activity.map((item, index) => (
              <Item key={index} role="listitem" className="flex-nowrap">
                <Avatar className="size-6 text-[10px]">
                  <AvatarFallback>{item.who.charAt(0)}</AvatarFallback>
                </Avatar>
                <ItemContent className="basis-auto">
                  <p>
                    <span className="font-medium">{item.who}</span>{" "}
                    <span className="text-muted-foreground">{item.what}</span>
                  </p>
                </ItemContent>
                <ItemActions className="text-xs text-muted-foreground">{item.when}</ItemActions>
              </Item>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Custom domain</CardTitle>
          <CardDescription>shop.harbor.example points here. The certificate renews on its own.</CardDescription>
          <CardAction>
            <Badge variant="success">Verified</Badge>
          </CardAction>
        </CardHeader>
      </Card>
    </ExampleShell>
  )
}
