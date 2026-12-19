"use client"

import { AppLink, useActivePath, useNavigate } from "@/lib/ui-router"
import { DataTable, type DataTableColumn } from "@/registry/blocks/data-table"
import { PageHeader, PageHeaderActions, PageHeaderDescription, PageHeaderHeading, PageHeaderTitle } from "@/registry/blocks/page-header"
import { Breadcrumb } from "@/components/ui/breadcrumb"
import { Badge } from "@/components/ui/badge"

import { pageSize, type Invoice, type queryInvoices } from "./data"

const status = {
  paid: { label: "Paid", variant: "success" },
  due: { label: "Due", variant: "warning" },
  overdue: { label: "Overdue", variant: "destructive" },
} as const

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" })

const columns: DataTableColumn<Invoice>[] = [
  { key: "id", header: "Invoice", sortable: true },
  { key: "customer", header: "Customer", sortable: true },
  {
    key: "status",
    header: "Status",
    cell: (invoice) => <Badge variant={status[invoice.status].variant}>{status[invoice.status].label}</Badge>,
  },
  { key: "amount", header: "Amount", sortable: true, align: "right", cell: (invoice) => money.format(invoice.amount) },
]

const states = [
  { value: "", label: "Data" },
  { value: "loading", label: "Loading" },
  { value: "empty", label: "Empty" },
  { value: "error", label: "Failed" },
]

export function DataTablePreview({ state, ...result }: ReturnType<typeof queryInvoices> & { state: string }) {
  const path = useActivePath()
  const navigate = useNavigate()

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <PageHeader>
        <PageHeaderHeading>
          <Breadcrumb items={[{ label: "Sales", href: "/blocks/data-table" }, { label: "Invoices" }]} />
          <PageHeaderTitle>Invoices</PageHeaderTitle>
          <PageHeaderDescription>Search, filter and sort the invoices you sent.</PageHeaderDescription>
        </PageHeaderHeading>
        <PageHeaderActions>
          <nav aria-label="Preview state" className="flex gap-0.5">
            {states.map((item) => (
              <AppLink
                key={item.value}
                href={item.value ? `${path}?state=${item.value}` : path}
                aria-current={state === item.value ? "true" : undefined}
                className="flex h-7 items-center rounded-md px-2.5 text-sm font-medium text-muted-foreground hover:bg-hover hover:text-foreground aria-current:bg-pressed aria-current:text-foreground"
              >
                {item.label}
              </AppLink>
            ))}
          </nav>
        </PageHeaderActions>
      </PageHeader>
      <DataTable
        label="Invoices"
        columns={columns}
        rowKey={(invoice) => invoice.id}
        pageSize={pageSize}
        searchPlaceholder="Search invoice or customer"
        filterOptions={[
          {
            key: "status",
            label: "Status",
            options: Object.entries(status).map(([value, item]) => ({ value, label: item.label })),
          },
        ]}
        {...result}
        rows={state === "empty" ? [] : result.rows}
        total={state === "empty" ? 0 : result.total}
        loading={state === "loading"}
        error={state === "error" ? "Invoices could not be loaded. Check the connection and try again." : undefined}
        onRetry={state === "error" ? () => navigate(path) : undefined}
        emptyMessage="No invoices yet. They appear here after the first sale."
      />
    </div>
  )
}
