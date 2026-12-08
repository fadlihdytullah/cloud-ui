const customers = [
  "Harbor & Pine",
  "Meridian Seed Cooperative",
  "Oru Studio",
  "Quill Freight",
  "Lantern Dental",
  "Basalt Cycling Club",
  "Verbena Catering",
]
const statuses = ["paid", "paid", "paid", "due", "paid", "overdue"] as const

export const invoices = Array.from({ length: 23 }, (_, index) => ({
  id: `INV-${String(142 + index).padStart(4, "0")}`,
  customer: customers[(index * 3) % customers.length],
  status: statuses[(index * 5) % statuses.length],
  amount: ((index * 7919 + 1213) % 5000) + 37.25,
}))

export type Invoice = (typeof invoices)[number]

export const pageSize = 8

export function queryInvoices(params: Record<string, string | string[] | undefined>) {
  const text = (key: string) => (typeof params[key] === "string" ? params[key] : "")
  const filters = { q: text("q"), status: text("status") }
  const sort = text("sort")
  const page = Math.max(1, Math.trunc(Number(text("page"))) || 1)
  const column = sort.replace(/^-/, "")

  const matches = invoices.filter(
    (invoice) =>
      (!filters.status || invoice.status === filters.status) &&
      `${invoice.id} ${invoice.customer}`.toLowerCase().includes(filters.q.toLowerCase())
  )
  if (column === "id" || column === "customer" || column === "amount") {
    matches.sort((a, b) => (a[column] < b[column] ? -1 : a[column] > b[column] ? 1 : 0))
    if (sort.startsWith("-")) matches.reverse()
  }

  return { rows: matches.slice((page - 1) * pageSize, page * pageSize), total: matches.length, page, sort, filters }
}
