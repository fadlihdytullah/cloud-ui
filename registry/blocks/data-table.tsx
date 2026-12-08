"use client"

import { useEffect, useState, type FormEvent, type ReactNode } from "react"
import { ArrowDownIcon, ArrowUpIcon, ChevronsUpDownIcon } from "lucide-react"

import { AppLink, useActivePath, useNavigate } from "@/lib/ui-router"
import { cn } from "@/lib/utils"
import { Button, buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

type DataTableColumn<Row> = {
  key: string
  header: string
  sortable?: boolean
  align?: "right"
  cell?: (row: Row) => ReactNode
}

type DataTableFilter = { key: string; label: string; options: { value: string; label: string }[] }

type DataTableQuery = { page?: number; sort?: string; filters?: Record<string, string | undefined> }

type DataTableProps<Row> = DataTableQuery & {
  label: string
  columns: DataTableColumn<Row>[]
  rows: Row[]
  rowKey: (row: Row) => string | number
  total: number
  page: number
  pageSize: number
  filterOptions?: DataTableFilter[]
  query?: Record<string, string | undefined>
  searchPlaceholder?: string
  loading?: boolean
  error?: string
  onRetry?: () => void
  emptyMessage?: string
}

const anyValue = "__any"

function dataTableHref(path: string, { page, sort, filters = {} }: DataTableQuery) {
  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(filters)) if (value) params.set(key, value)
  if (sort) params.set("sort", sort)
  if (page && page > 1) params.set("page", String(page))
  const query = params.toString()
  return query ? `${path}?${query}` : path
}

function SearchBox({
  value,
  placeholder,
  onSearch,
}: {
  value: string
  placeholder: string
  onSearch: (value: string) => void
}) {
  const [draft, setDraft] = useState(value)
  useEffect(() => setDraft(value), [value])

  return (
    <form
      role="search"
      className="w-full sm:w-64"
      onSubmit={(event: FormEvent) => {
        event.preventDefault()
        onSearch(draft.trim())
      }}
    >
      <Input
        type="search"
        enterKeyHint="search"
        aria-label={placeholder}
        placeholder={placeholder}
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
      />
    </form>
  )
}

function DataTable<Row>({
  label,
  columns,
  rows,
  rowKey,
  total,
  page,
  pageSize,
  sort,
  filters = {},
  filterOptions = [],
  query,
  searchPlaceholder,
  loading,
  error,
  onRetry,
  emptyMessage = "Nothing here yet.",
}: DataTableProps<Row>) {
  const path = useActivePath()
  const navigate = useNavigate()
  const href = (change: DataTableQuery) =>
    dataTableHref(path, { page: 1, sort, ...change, filters: { ...query, ...(change.filters ?? filters) } })
  const filtered = Object.values(filters).some(Boolean)
  const lastPage = Math.max(1, Math.ceil(total / pageSize))
  const setFilter = (key: string, value: string) =>
    navigate(href({ filters: { ...filters, [key]: value } }), { preserveScroll: true })

  const clearLink = (
    <AppLink href={href({ filters: {} })} preserveScroll className={buttonVariants({ variant: "link", size: "sm" })}>
      Clear filters
    </AppLink>
  )

  const message = (children: ReactNode) => (
    <TableRow className="hover:bg-transparent">
      <TableCell colSpan={columns.length} className="py-10 text-center whitespace-normal">
        <div className="flex flex-col items-center gap-2 text-muted-foreground">{children}</div>
      </TableCell>
    </TableRow>
  )

  const body = () => {
    if (loading)
      return Array.from({ length: Math.min(pageSize, 5) }, (_, index) => (
        <TableRow key={index} aria-hidden className="hover:bg-transparent">
          {columns.map((column) => (
            <TableCell key={column.key}>
              <span className="block h-4 animate-pulse rounded-sm bg-muted motion-reduce:animate-none" />
            </TableCell>
          ))}
        </TableRow>
      ))

    if (error)
      return message(
        <>
          <p role="alert" className="text-foreground">
            {error}
          </p>
          {onRetry ? (
            <Button variant="outline" size="sm" onClick={onRetry}>
              Try again
            </Button>
          ) : (
            <AppLink href={href({ page })} preserveScroll className={buttonVariants({ variant: "outline", size: "sm" })}>
              Try again
            </AppLink>
          )}
        </>
      )

    if (!rows.length) {
      if (page > 1 && total > 0)
        return message(
          <>
            <p>This page is empty.</p>
            <AppLink href={href({})} preserveScroll className={buttonVariants({ variant: "outline", size: "sm" })}>
              Go to the first page
            </AppLink>
          </>
        )
      return message(
        filtered ? (
          <>
            <p>No results match these filters.</p>
            {clearLink}
          </>
        ) : (
          <p>{emptyMessage}</p>
        )
      )
    }

    return rows.map((row) => (
      <TableRow key={rowKey(row)}>
        {columns.map((column) => (
          <TableCell key={column.key} className={cn(column.align === "right" && "text-right tabular-nums")}>
            {column.cell ? column.cell(row) : (row as Record<string, ReactNode>)[column.key]}
          </TableCell>
        ))}
      </TableRow>
    ))
  }

  return (
    <div data-slot="data-table" className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        {searchPlaceholder && (
          <SearchBox value={filters.q ?? ""} placeholder={searchPlaceholder} onSearch={(value) => setFilter("q", value)} />
        )}
        {filterOptions.map((filter) => {
          const items = [{ value: anyValue, label: `Any ${filter.label.toLowerCase()}` }, ...filter.options]
          return (
            <Select
              key={filter.key}
              items={items}
              value={filters[filter.key] || anyValue}
              onValueChange={(value) => setFilter(filter.key, value === anyValue ? "" : String(value))}
            >
              <SelectTrigger aria-label={filter.label}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {items.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )
        })}
        {filtered && clearLink}
      </div>
      <div className="rounded-lg border bg-card">
        <Table aria-label={label} aria-busy={loading || undefined}>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              {columns.map((column) => {
                const direction = sort === column.key ? "ascending" : sort === `-${column.key}` ? "descending" : undefined
                const next = direction === "ascending" ? `-${column.key}` : direction ? undefined : column.key
                const Icon = direction === "ascending" ? ArrowUpIcon : direction ? ArrowDownIcon : ChevronsUpDownIcon
                return (
                  <TableHead key={column.key} aria-sort={direction} className={cn(column.align === "right" && "text-right")}>
                    {column.sortable ? (
                      <AppLink
                        href={href({ sort: next })}
                        preserveScroll
                        className={cn(
                          "inline-flex items-center gap-1 rounded-sm outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
                          direction && "text-foreground"
                        )}
                      >
                        {column.header}
                        <Icon aria-hidden className="size-3.5" />
                      </AppLink>
                    ) : (
                      column.header
                    )}
                  </TableHead>
                )
              })}
            </TableRow>
          </TableHeader>
          <TableBody>{body()}</TableBody>
        </Table>
      </div>
      <p role="status" className="sr-only">
        {loading ? "Loading results" : ""}
      </p>
      {!loading && !error && rows.length > 0 && (
        <nav aria-label="Pagination" className="flex items-center justify-between gap-3 text-sm">
          <p className="text-muted-foreground tabular-nums">
            {(page - 1) * pageSize + 1}–{(page - 1) * pageSize + rows.length} of {total}
          </p>
          <div className="flex gap-2">
            {[
              { text: "Previous", to: page - 1, enabled: page > 1 },
              { text: "Next", to: page + 1, enabled: page < lastPage },
            ].map(({ text, to, enabled }) =>
              enabled ? (
                <AppLink
                  key={text}
                  href={href({ page: to })}
                  preserveScroll
                  className={buttonVariants({ variant: "outline", size: "sm" })}
                >
                  {text}
                </AppLink>
              ) : (
                <span
                  key={text}
                  aria-disabled="true"
                  className={buttonVariants({ variant: "outline", size: "sm", className: "pointer-events-none opacity-50" })}
                >
                  {text}
                </span>
              )
            )}
          </div>
        </nav>
      )}
    </div>
  )
}

export { DataTable, dataTableHref, type DataTableColumn, type DataTableFilter, type DataTableQuery }
