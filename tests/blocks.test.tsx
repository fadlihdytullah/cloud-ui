import { readFileSync } from "node:fs"
import { useState, type ComponentProps, type MouseEvent } from "react"
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { compile } from "tailwindcss"

import registry from "@/registry.json"
import { pageSize, queryInvoices } from "@/app/blocks/data-table/data"
import { AppShell } from "@/registry/blocks/app-shell"
import { DataTable } from "@/registry/blocks/data-table"
import { SidebarShell } from "@/registry/blocks/sidebar-shell"
import { LoginForm } from "@/registry/blocks/login-form"
import { SignUpPage } from "@/registry/pages/sign-up"
import { LoginPreview } from "@/app/blocks/login-form/preview"
import ProjectsEntry from "@/app/examples/projects/page"
import CustomersEntry from "@/app/examples/customers/page"
import InertiaProjects from "@/registry/pages/inertia/projects"
import InertiaCustomers from "@/registry/pages/inertia/customers"
import { Breadcrumb } from "@/components/ui/breadcrumb"
import { UserMenu } from "@/registry/blocks/user-menu"
import { Button } from "@/components/ui/button"
import { Pagination, pageRange } from "@/components/ui/pagination"
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "@/components/ui/button-group"
import { DatePicker, DateRangePicker } from "@/components/ui/date-picker"
import { Calendar } from "@/components/ui/calendar"
import { InputGroup, InputGroupInput } from "@/components/ui/input-group"
import theme from "@/registry/base/theme.json"
import type { DateRange } from "react-day-picker"
import { FormActions, FormPage, FormSection } from "@/registry/blocks/form-page"
import { PageHeader, PageHeaderTitle } from "@/registry/blocks/page-header"
import { SettingsForm, useSettingsForm } from "@/registry/blocks/settings-form"

const router = vi.hoisted(() => ({ path: "/", visits: [] as string[], navigate: vi.fn() }))

vi.mock("@/lib/ui-router", () => ({
  AppLink: ({ preserveScroll, onClick, ...props }: ComponentProps<"a"> & { preserveScroll?: boolean }) => (
    <a
      {...props}
      data-preserve-scroll={preserveScroll || undefined}
      onClick={(event: MouseEvent<HTMLAnchorElement>) => {
        onClick?.(event)
        event.preventDefault()
        router.visits.push(props.href!)
      }}
    />
  ),
  useActivePath: () => {
    if (router.path === "unknown") throw new Promise(() => {})
    return router.path
  },
  useNavigate: () => router.navigate,
}))

beforeEach(() => {
  router.path = "/"
  router.visits = []
  router.navigate.mockClear()
})
afterEach(cleanup)

const tabs = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Settings", href: "/settings" },
]
const subNav = [
  {
    label: "Project",
    items: [
      { label: "General", href: "/settings" },
      { label: "Domains", href: "/settings/domains" },
    ],
  },
]

const currentIn = (name: string) =>
  within(screen.getAllByRole("navigation", { name })[0])
    .queryAllByRole("link")
    .filter((link) => link.hasAttribute("aria-current"))
    .map((link) => `${link.textContent}:${link.getAttribute("aria-current")}`)

describe("app shell", () => {
  const shell = (
    <AppShell
      breadcrumbs={[{ label: "Acme", href: "/", options: [{ label: "Acme", href: "/" }, { label: "Oru", href: "/oru" }] }]}
      tabs={tabs}
      subNav={subNav}
      searchItems={[...tabs, ...subNav[0].items.slice(1)]}
    >
      content
    </AppShell>
  )

  it.each([
    ["/", ["Home:page"], []],
    ["/projects/42/builds", ["Projects:true"], []],
    ["/settings/domains", ["Settings:true"], ["Domains:page"]],
    ["/settingsx", [], []],
  ])("marks the active menu for %s", (path, tab, sub) => {
    router.path = path
    render(shell)
    expect(currentIn("Sections")).toEqual(tab)
    expect(currentIn("Section")).toEqual(sub)
  })

  it.each(["/orders/open", "/orders/open/42"])("visibly styles the current menu items on %s", async (path) => {
    router.path = path
    render(
      <AppShell tabs={[{ label: "Orders", href: "/orders/open" }]} subNav={[{ items: [{ label: "Waiting", href: "/orders/open" }] }]}>
        x
      </AppShell>
    )
    for (const name of ["Orders", "Waiting"]) {
      const link = screen.getByRole("link", { name })
      const variants = [...link.classList].filter((item) => item.startsWith("aria-")).map((item) => item.slice(0, item.lastIndexOf(":")))
      expect(variants.length).toBeGreaterThan(0)
      for (const variant of variants) {
        const css = (await compile("@tailwind utilities;")).build([`${variant}:underline`])
        const selector = css.match(/underline(\[[^\]]+\])/)![1]
        expect(link.matches(selector), `${variant} compiles to ${selector}`).toBe(true)
      }
    }
  })

  it("shows the menus before the path is known, as Next does while prerendering", () => {
    router.path = "unknown"
    render(
      <AppShell tabs={[{ label: "Orders", href: "/orders" }]} subNav={[{ items: [{ label: "All", href: "/orders" }] }]}>
        <p>content</p>
      </AppShell>
    )
    expect(screen.getByRole("link", { name: "Orders" }).getAttribute("aria-current")).toBeNull()
    expect(screen.getByRole("link", { name: "All" })).toBeTruthy()
    expect(screen.getByText("content")).toBeTruthy()
  })

  it("takes every menu item from the app", () => {
    render(<AppShell>content</AppShell>)
    expect(screen.queryAllByRole("link")).toHaveLength(0)
    expect(screen.queryByRole("button")).toBeNull()
  })

  it("switches from a breadcrumb", async () => {
    const user = userEvent.setup()
    render(shell)
    await user.click(screen.getByRole("button", { name: "Switch from Acme" }))
    await user.click(await screen.findByRole("menuitem", { name: "Oru" }))
    expect(router.visits).toEqual(["/oru"])
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull())
  })

  it("opens search with Ctrl+K, filters, and opens a result with the keyboard", async () => {
    const user = userEvent.setup()
    render(shell)
    await user.keyboard("{Control>}k{/Control}")
    const input = await screen.findByRole("combobox", { name: "Search" })
    await waitFor(() => expect(document.activeElement).toBe(input))
    await user.keyboard("dom")
    expect(screen.getAllByRole("option").map((option) => option.textContent)).toEqual(["Domains"])
    await user.keyboard("{Enter}")
    expect(router.visits).toEqual(["/settings/domains"])
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
  })

  it("closes search with Ctrl+K again or Escape, back on the Search button", async () => {
    const user = userEvent.setup()
    render(shell)
    const button = screen.getByRole("button", { name: /Search/ })
    await user.click(button)
    await waitFor(() => expect(document.activeElement).toBe(screen.getByRole("combobox", { name: "Search" })))
    await user.keyboard("{Control>}k{/Control}")
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
    await user.keyboard("{Control>}k{/Control}")
    await waitFor(() => expect(document.activeElement).toBe(screen.getByRole("combobox", { name: "Search" })))
    await user.keyboard("{Escape}")
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
    expect(document.activeElement).toBe(button)
    expect(router.visits).toEqual([])
  })

  it("uses Command instead of Control on a Mac", async () => {
    vi.spyOn(navigator, "userAgent", "get").mockReturnValue("Mozilla/5.0 (Macintosh)")
    const user = userEvent.setup()
    render(shell)
    await user.keyboard("{Control>}k{/Control}")
    expect(screen.queryByRole("dialog")).toBeNull()
    await user.keyboard("{Meta>}k{/Meta}")
    expect(await screen.findByRole("dialog")).toBeTruthy()
    vi.restoreAllMocks()
  })

  it("separates switcher crumbs with the Breadcrumb chevron, not a slash", () => {
    const { container } = render(<Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Here" }]} />)
    const chevron = container.querySelector("li svg")!.outerHTML
    render(
      <AppShell
        breadcrumbs={[
          { label: "Acme", href: "/", options: [] },
          { label: "storefront", href: "/storefront" },
        ]}
      >
        x
      </AppShell>
    )
    const trail = screen.getAllByRole("navigation", { name: "Breadcrumb" }).at(-1)!
    expect(trail.textContent).not.toContain("/")
    const separators = [...trail.querySelectorAll("li > svg")]
    expect(separators.map((svg) => svg.outerHTML)).toEqual([chevron])
    expect(separators[0].getAttribute("aria-hidden")).toBe("true")
  })

  it("opens the section drawer and closes it after picking a page", async () => {
    const user = userEvent.setup()
    router.path = "/settings"
    render(shell)
    await user.click(screen.getByRole("button", { name: "Section menu: General" }))
    const drawer = await screen.findByRole("dialog")
    await user.click(within(drawer).getByRole("link", { name: "Domains" }))
    expect(router.visits).toEqual(["/settings/domains"])
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
  })
})

describe("data table", () => {
  const table = (props: Partial<ComponentProps<typeof DataTable<{ id: string; name: string }>>>) => (
    <DataTable
      label="Orders"
      columns={[
        { key: "id", header: "Order" },
        { key: "name", header: "Name", sortable: true },
      ]}
      rows={[{ id: "A1", name: "Oru" }]}
      rowKey={(row) => row.id}
      total={25}
      page={2}
      pageSize={10}
      searchPlaceholder="Search orders"
      filterOptions={[{ key: "status", label: "Status", options: [{ value: "paid", label: "Paid" }] }]}
      {...props}
    />
  )
  const hrefOf = (name: string | RegExp) => screen.getByRole("link", { name }).getAttribute("href")

  beforeEach(() => {
    router.path = "/orders"
  })

  it.each([
    [undefined, "/orders?status=paid&sort=name", null],
    ["name", "/orders?status=paid&sort=-name", "ascending"],
    ["-name", "/orders?status=paid", "descending"],
  ])("cycles sort %s and returns to page 1", (sort, href, direction) => {
    render(table({ sort, filters: { status: "paid" } }))
    expect(hrefOf("Name")).toBe(href)
    expect(screen.getByRole("columnheader", { name: "Name" }).getAttribute("aria-sort")).toBe(direction)
  })

  it("pages through links that keep sort and filters", () => {
    render(table({ sort: "-name", filters: { q: "or u", status: "" } }))
    expect(hrefOf("Previous")).toBe("/orders?q=or+u&sort=-name")
    expect(hrefOf("Next")).toBe("/orders?q=or+u&sort=-name&page=3")
    expect(screen.getByText("11–11 of 25")).toBeTruthy()
  })

  it("has no previous link on the first page and no next link on the last", () => {
    const { rerender } = render(table({ page: 1 }))
    expect(screen.queryByRole("link", { name: "Previous" })).toBeNull()
    rerender(table({ page: 3 }))
    expect(screen.queryByRole("link", { name: "Next" })).toBeNull()
  })

  it("keeps other query parameters on links without counting them as filters", () => {
    render(table({ query: { tab: "invoices" }, filters: {} }))
    expect(hrefOf("Name")).toBe("/orders?tab=invoices&sort=name")
    expect(hrefOf("Next")).toBe("/orders?tab=invoices&page=3")
    expect(screen.queryByRole("link", { name: "Clear filters" })).toBeNull()
  })

  it("raises outline link buttons with a hairline ring", () => {
    render(table({}))
    const link = screen.getByRole("link", { name: "Next" })
    expect(link.classList.contains("ring-foreground/20")).toBe(true)
  })

  it("searches on enter and drops an emptied search", async () => {
    const user = userEvent.setup()
    render(table({ sort: "name", filters: { q: "oru" } }))
    const box = screen.getByRole("searchbox", { name: "Search orders" })
    await user.clear(box)
    await user.type(box, " pine {Enter}")
    expect(router.navigate).toHaveBeenLastCalledWith("/orders?q=pine&sort=name", { preserveScroll: true })
    await user.clear(box)
    await user.type(box, "{Enter}")
    expect(router.navigate).toHaveBeenLastCalledWith("/orders?sort=name", { preserveScroll: true })
  })

  it("filters through navigation and can reset to any", async () => {
    const user = userEvent.setup()
    const { rerender } = render(table({}))
    await user.click(screen.getByRole("combobox", { name: "Status" }))
    await user.click(await screen.findByRole("option", { name: "Paid" }))
    expect(router.navigate).toHaveBeenLastCalledWith("/orders?status=paid", { preserveScroll: true })
    rerender(table({ filters: { status: "paid" } }))
    await user.click(screen.getByRole("combobox", { name: "Status" }))
    await user.click(await screen.findByRole("option", { name: "Any status" }))
    expect(router.navigate).toHaveBeenLastCalledWith("/orders", { preserveScroll: true })
  })

  it("shows loading instead of old rows", () => {
    render(table({ loading: true }))
    expect(screen.getByRole("table").getAttribute("aria-busy")).toBe("true")
    expect(screen.queryByText("Oru")).toBeNull()
    expect(screen.getByRole("status").textContent).toBe("Loading results")
  })

  it("shows a failure with a way to retry", async () => {
    const user = userEvent.setup()
    const onRetry = vi.fn()
    render(table({ error: "Orders could not be loaded.", onRetry }))
    expect(screen.getByRole("alert").textContent).toBe("Orders could not be loaded.")
    expect(screen.queryByText("Oru")).toBeNull()
    await user.click(screen.getByRole("button", { name: "Try again" }))
    expect(onRetry).toHaveBeenCalledOnce()
  })

  it.each([
    [{ rows: [], total: 0, page: 1 }, "Nothing here yet.", null],
    [{ rows: [], total: 0, page: 1, filters: { q: "zz" } }, "No results match these filters.", "Clear filters"],
    [{ rows: [], total: 25, page: 9 }, "This page is empty.", "Go to the first page"],
  ])("explains an empty result %#", (props, text, action) => {
    render(table(props))
    expect(screen.getByText(text)).toBeTruthy()
    if (action) expect(screen.getAllByRole("link", { name: action })[0].getAttribute("href")).toBe("/orders")
  })

  it("selects rows for bulk actions, with select-all and its mixed state", async () => {
    const user = userEvent.setup()
    const bulkActions = vi.fn((selected: { id: string }[], clear: () => void) => (
      <Button onClick={clear}>Remind {selected.map((row) => row.id).join(" ")}</Button>
    ))
    render(table({ rows: [{ id: "A1", name: "Oru" }, { id: "A2", name: "Pine" }], bulkActions }))
    const all = screen.getByRole("checkbox", { name: "Select all rows" })
    expect(screen.queryByText(/selected$/)).toBeNull()
    await user.click(screen.getByRole("checkbox", { name: "Select A2" }))
    expect(all.getAttribute("aria-checked")).toBe("mixed")
    expect(screen.getByText("1 selected")).toBeTruthy()
    expect(screen.getByRole("checkbox", { name: "Select A2" }).closest("tr")?.hasAttribute("data-selected")).toBe(true)
    await user.click(all)
    expect(all.getAttribute("aria-checked")).toBe("true")
    await user.click(screen.getByRole("button", { name: "Remind A1 A2" }))
    expect(all.getAttribute("aria-checked")).toBe("false")
    // The bar unmounts with the focused button; focus moves to select-all, not the body.
    expect(document.activeElement).toBe(all)
    expect(screen.queryByText(/selected$/)).toBeNull()
    await user.click(screen.getByRole("checkbox", { name: "Select A1" }))
    await user.click(screen.getByRole("button", { name: "Clear" }))
    expect(screen.queryByText(/selected$/)).toBeNull()
    expect(document.activeElement).toBe(all)
  })

  it("has no selection column without bulkActions, and spans it in messages with them", () => {
    const { rerender } = render(table({}))
    expect(screen.queryByRole("checkbox")).toBeNull()
    rerender(table({ rows: [], total: 0, page: 1, bulkActions: () => null }))
    expect(screen.getByText("Nothing here yet.").closest("td")?.colSpan).toBe(3)
    expect(screen.getByRole<HTMLElement>("checkbox", { name: "Select all rows" }).hasAttribute("data-disabled")).toBe(true)
  })

  it("preview server query filters, sorts and pages the whole set", () => {
    const first = queryInvoices({ sort: "-amount", status: "paid" })
    const second = queryInvoices({ sort: "-amount", status: "paid", page: "2" })
    const amounts = [...first.rows, ...second.rows].map((row) => row.amount)
    expect(amounts).toEqual([...amounts].sort((a, b) => b - a))
    expect(first.rows).toHaveLength(pageSize)
    expect(first.total).toBeGreaterThan(pageSize)
    expect(queryInvoices({ q: "ORU" }).rows.every((row) => row.customer === "Oru Studio")).toBe(true)
    expect(queryInvoices({ page: "-3", sort: "nope" }).page).toBe(1)
  })
})

describe("sample pages", () => {
  const projectRows = () =>
    within(screen.getByRole("tabpanel"))
      .getAllByRole("listitem")
      .map((item) => within(item).getAllByRole("link")[0].textContent)
  const hrefOf = (name: string) => screen.queryByRole("link", { name })?.getAttribute("href") ?? null

  it.each([
    [{ page: "2" }, ["docs-site", "mobile-api", "analytics-etl"], "6–8 of 8", "/examples/projects", null],
    [{}, ["storefront", "billing-worker", "image-service", "admin-portal", "search-indexer"], "1–5 of 8", null, "/examples/projects?page=2"],
    [{ page: "9" }, ["docs-site", "mobile-api", "analytics-etl"], "6–8 of 8", "/examples/projects", null],
    [{ page: "two" }, ["storefront", "billing-worker", "image-service", "admin-portal", "search-indexer"], "1–5 of 8", null, "/examples/projects?page=2"],
    [{ status: "running", page: "2" }, ["mobile-api"], "6–6 of 6", "/examples/projects?status=running", null],
    [{ status: "running" }, ["storefront", "billing-worker", "image-service", "search-indexer", "docs-site"], "1–5 of 6", null, "/examples/projects?status=running&page=2"],
    [{ status: "bogus", page: "2" }, ["docs-site", "mobile-api", "analytics-etl"], "6–8 of 8", "/examples/projects", null],
  ])("projects reads ?page=%o and links to the other pages", async (params, names, count, previous, next) => {
    router.path = "/examples/projects"
    render(await ProjectsEntry({ searchParams: Promise.resolve(params) }))
    expect(projectRows()).toEqual(names)
    expect(screen.getByText(count)).toBeTruthy()
    expect(hrefOf("Previous")).toBe(previous)
    expect(hrefOf("Next")).toBe(next)
    expect(screen.getByRole("link", { name: next ? "Next" : "Previous" }).hasAttribute("data-preserve-scroll")).toBe(true)
  })

  it("projects puts the status tab in the address and goes back to page 1 on a new tab or search", async () => {
    const user = userEvent.setup()
    render(<InertiaProjects page={2} status="running" />)
    expect(screen.getByRole("tab", { name: /Running/ }).getAttribute("aria-selected")).toBe("true")
    await user.click(screen.getByRole("tab", { name: /Archived/ }))
    expect(router.navigate).toHaveBeenLastCalledWith("/examples/projects?status=archived", { preserveScroll: true })
    await user.click(screen.getByRole("tab", { name: /All/ }))
    expect(router.navigate).toHaveBeenLastCalledWith("/examples/projects", { preserveScroll: true })
    router.navigate.mockClear()
    await user.type(screen.getByRole("searchbox", { name: "Search projects" }), "m")
    expect(router.navigate).toHaveBeenCalledExactlyOnceWith("/examples/projects?status=running", { preserveScroll: true })
  })

  it("projects takes the page from Inertia props", () => {
    render(<InertiaProjects page={2} />)
    expect(screen.getByText("6–8 of 8")).toBeTruthy()
  })

  it("customers lists invoices in the data table, filtered from the address", async () => {
    const user = userEvent.setup()
    router.path = "/examples/customers"
    render(await CustomersEntry({ searchParams: Promise.resolve({ tab: "invoices", status: "overdue" }) }))
    expect(screen.getByRole("tab", { name: /Invoices/ }).getAttribute("aria-selected")).toBe("true")
    const table = screen.getByRole("table", { name: "Invoices for Oru Studio" })
    expect(table.closest("[data-slot=data-table]")).toBeTruthy()
    expect(within(table).getAllByRole("row").slice(1).map((row) => row.children[1]?.textContent)).toEqual(["INV-0151"])
    expect(screen.getByText("1–1 of 1")).toBeTruthy()
    await user.click(screen.getByRole("combobox", { name: "Status" }))
    await user.click(await screen.findByRole("option", { name: "Paid" }))
    expect(router.navigate).toHaveBeenLastCalledWith("/examples/customers?tab=invoices&status=paid", { preserveScroll: true })
  })

  it("customers keeps the tab in the address, so the overdue link works again after a tab change", async () => {
    const user = userEvent.setup()
    router.path = "/examples/customers"
    const { rerender } = render(<InertiaCustomers tab="invoices" status="overdue" />)
    await user.click(screen.getByRole("tab", { name: "Overview" }))
    expect(router.navigate).toHaveBeenLastCalledWith("/examples/customers?status=overdue", { preserveScroll: true })
    expect(screen.getByRole("tab", { name: /Invoices/ }).getAttribute("aria-selected")).toBe("true")
    rerender(<InertiaCustomers status="overdue" />)
    expect(screen.getByRole("tab", { name: "Overview" }).getAttribute("aria-selected")).toBe("true")
    rerender(<InertiaCustomers tab="invoices" status="overdue" />)
    expect(screen.getByRole("tab", { name: /Invoices/ }).getAttribute("aria-selected")).toBe("true")
    await user.click(screen.getByRole("tab", { name: "Notes" }))
    expect(router.navigate).toHaveBeenLastCalledWith("/examples/customers?tab=notes&status=overdue", { preserveScroll: true })
  })

  it("customers ignores an unknown status", async () => {
    render(await CustomersEntry({ searchParams: Promise.resolve({ tab: "invoices", status: "bogus" }) }))
    expect(screen.getByRole("combobox", { name: "Status" }).textContent).toBe("Any status")
    expect(screen.getByText("1–4 of 4")).toBeTruthy()
  })

  it("customers selects invoices and sends a reminder for them", async () => {
    const user = userEvent.setup()
    render(<InertiaCustomers tab="invoices" />)
    const all = screen.getByRole("checkbox", { name: "Select all rows" })
    await user.click(screen.getByRole("checkbox", { name: "Select INV-0151" }))
    expect(all.getAttribute("aria-checked")).toBe("mixed")
    await user.click(all)
    expect(screen.getByText("4 selected")).toBeTruthy()
    await user.click(screen.getByRole("button", { name: "Send reminder" }))
    expect(await screen.findByText("Reminder sent for 4 invoices")).toBeTruthy()
    expect(screen.queryByText("4 selected")).toBeNull()
  })

  it("customers opens on the overview with every invoice, and follows a link to the invoices tab", () => {
    const { rerender } = render(<InertiaCustomers />)
    expect(screen.getByRole("tab", { name: "Overview" }).getAttribute("aria-selected")).toBe("true")
    expect(screen.getByRole("link", { name: "Open overdue invoices" }).getAttribute("href")).toBe(
      "/examples/customers?tab=invoices&status=overdue"
    )
    expect(screen.getByText("1–4 of 4")).toBeTruthy()
    rerender(<InertiaCustomers tab="invoices" status="overdue" />)
    expect(screen.getByRole("tab", { name: /Invoices/ }).getAttribute("aria-selected")).toBe("true")
    expect(screen.getByText("1–1 of 1")).toBeTruthy()
  })
})

describe("sidebar shell", () => {
  const nav = [
    { items: [{ label: "Overview", href: "/" }] },
    {
      label: "Sales",
      items: [
        { label: "Customers", href: "/customers", badge: 12 },
        { label: "Invoices", href: "/invoices" },
      ],
    },
  ]

  it.each([
    ["/", ["Overview:page"]],
    ["/customers", ["Customers12:page"]],
    ["/customers/42", ["Customers12:true"]],
    ["/customersx", []],
  ])("marks the active item for %s", (path, expected) => {
    router.path = path
    render(<SidebarShell nav={nav}>content</SidebarShell>)
    expect(currentIn("Main")).toEqual(expected)
  })

  it("shows breadcrumbs with the last one as the current page", () => {
    render(
      <SidebarShell nav={nav} breadcrumbs={[{ label: "Customers", href: "/customers" }, { label: "Oru Studio" }]}>
        content
      </SidebarShell>
    )
    const crumbs = within(screen.getByRole("navigation", { name: "Breadcrumb" }))
    expect(crumbs.getByRole("link", { name: "Customers" }).getAttribute("href")).toBe("/customers")
    expect(crumbs.getByText("Oru Studio").getAttribute("aria-current")).toBe("page")
  })

  it("hides and shows the desktop sidebar", async () => {
    const user = userEvent.setup()
    render(<SidebarShell nav={nav} bottomNav={[{ label: "Settings", href: "/settings" }]}>content</SidebarShell>)
    expect(screen.getByRole("navigation", { name: "Secondary" })).toBeTruthy()
    await user.click(screen.getByRole("button", { name: "Hide sidebar" }))
    expect(screen.getByRole("button", { name: "Show sidebar" }).getAttribute("aria-expanded")).toBe("false")
    expect(screen.getByRole("navigation", { name: "Main", hidden: true }).closest("aside")?.hasAttribute("inert")).toBe(true)
  })

  it("opens the menu in a drawer and closes it after navigating", async () => {
    const user = userEvent.setup()
    render(<SidebarShell nav={nav}>content</SidebarShell>)
    await user.click(screen.getByRole("button", { name: "Open menu" }))
    const drawer = await screen.findByRole("dialog")
    await user.click(within(drawer).getByRole("link", { name: "Invoices" }))
    expect(router.visits).toEqual(["/invoices"])
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
  })
})

describe("settings form", () => {
  function Form({ save }: { save: (values: { name: string }) => Promise<void> }) {
    const form = useSettingsForm({ name: "Oru" }, save)
    return (
      <SettingsForm dirty={form.dirty} saving={form.saving} error={form.error} onSave={form.save} onCancel={form.cancel}>
        <input aria-label="Name" value={form.values.name} onChange={(event) => form.set("name", event.target.value)} />
      </SettingsForm>
    )
  }
  const name = () => screen.getByRole<HTMLInputElement>("textbox", { name: "Name" })
  const bar = () => screen.queryByRole("region", { name: "Unsaved changes" })

  it("shows the save bar only while something differs", async () => {
    const user = userEvent.setup()
    render(<Form save={vi.fn()} />)
    expect(bar()).toBeNull()
    await user.type(name(), "x")
    expect(bar()?.classList.contains("dark")).toBe(true)
    await user.type(name(), "{Backspace}")
    expect(bar()).toBeNull()
  })

  it("cancel restores the original values without saving", async () => {
    const user = userEvent.setup()
    const save = vi.fn()
    render(<Form save={save} />)
    await user.type(name(), " Studio")
    await user.click(screen.getByRole("button", { name: "Cancel" }))
    expect(name().value).toBe("Oru")
    expect(bar()).toBeNull()
    expect(save).not.toHaveBeenCalled()
  })

  it("saves once even when clicked twice, then treats the saved values as original", async () => {
    const user = userEvent.setup()
    let finish = () => {}
    const save = vi.fn(() => new Promise<void>((done) => (finish = done)))
    render(<Form save={save} />)
    await user.type(name(), " Studio")
    await user.dblClick(screen.getByRole("button", { name: "Save changes" }))
    fireEvent.submit(name().form!)
    expect(save).toHaveBeenCalledExactlyOnceWith({ name: "Oru Studio" })
    expect(screen.getByRole<HTMLButtonElement>("button", { name: "Saving…" }).disabled).toBe(true)
    expect(screen.getByRole<HTMLButtonElement>("button", { name: "Cancel" }).disabled).toBe(true)
    await act(async () => finish())
    expect(bar()).toBeNull()
    expect(name().value).toBe("Oru Studio")
    await user.type(name(), "!")
    await user.click(screen.getByRole("button", { name: "Cancel" }))
    expect(name().value).toBe("Oru Studio")
  })

  it("treats a Next redirect from the save as saved, and never submits by address bar", async () => {
    const user = userEvent.setup()
    render(<Form save={() => Promise.reject(Object.assign(new Error("NEXT_REDIRECT"), { digest: "NEXT_REDIRECT;push;/;307;" }))} />)
    expect(name().form?.method).toBe("post")
    await user.type(name(), "x{Enter}")
    expect(bar()).toBeNull()
    expect(screen.queryByRole("alert")).toBeNull()
  })

  it("forgets a failure once the change is undone", async () => {
    const user = userEvent.setup()
    render(<Form save={() => Promise.reject(new Error("Nope."))} />)
    await user.type(name(), "x{Enter}")
    await screen.findByRole("alert")
    await user.type(name(), "{Backspace}y")
    expect(screen.queryByRole("alert")).toBeNull()
  })

  it("saves with the enter key", async () => {
    const user = userEvent.setup()
    const save = vi.fn(async () => {})
    render(<Form save={save} />)
    await user.type(name(), "x{Enter}")
    expect(save).toHaveBeenCalledOnce()
  })

  it.each([
    [new Error("That name is taken."), "That name is taken."],
    [new TypeError("Failed to fetch"), "Changes could not be saved. Try again."],
    ["boom", "Changes could not be saved. Try again."],
    [
      Object.assign(new Error("Minified React error #441; visit https://react.dev/errors/441"), { digest: "2201" }),
      "Changes could not be saved. Try again.",
    ],
  ])("keeps the input and explains a failed save %#", async (reason, message) => {
    const user = userEvent.setup()
    render(<Form save={() => Promise.reject(reason)} />)
    await user.type(name(), " Studio")
    await user.click(screen.getByRole("button", { name: "Save changes" }))
    expect((await screen.findByRole("alert")).textContent).toBe(message)
    expect(name().value).toBe("Oru Studio")
    expect(screen.getByRole<HTMLButtonElement>("button", { name: "Save changes" }).disabled).toBe(false)
  })
})

describe("user menu", () => {
  const user = { name: "Rani Wulandari", email: "rani@harbor.example" }

  it("shows the account in the row and signs out from the menu", async () => {
    const onSignOut = vi.fn()
    const events = userEvent.setup()
    render(<UserMenu user={user} items={[{ label: "Settings", href: "/settings" }]} onSignOut={onSignOut} />)
    expect(screen.getByText("rani@harbor.example")).toBeTruthy()
    await events.click(screen.getByRole("button", { name: /Rani Wulandari/ }))
    expect((await screen.findByRole("menuitem", { name: "Settings" })).getAttribute("href")).toBe("/settings")
    await events.click(screen.getByRole("menuitem", { name: "Sign out" }))
    expect(onSignOut).toHaveBeenCalledOnce()
  })

  it("names the avatar trigger and hides Sign out without a handler", async () => {
    const events = userEvent.setup()
    render(<UserMenu variant="avatar" user={user} items={[{ label: "Settings", href: "/settings" }]} />)
    await events.click(screen.getByRole("button", { name: "Account: Rani Wulandari" }))
    await screen.findByRole("menuitem", { name: "Settings" })
    expect(screen.queryByRole("menuitem", { name: "Sign out" })).toBeNull()
  })
})

describe("login form", () => {
  const email = () => screen.getByLabelText<HTMLInputElement>("Email")
  const password = () => screen.getByLabelText<HTMLInputElement>("Password")
  const button = () => screen.getByRole<HTMLButtonElement>("button", { name: /^Sign(ing)? in/ })
  async function fill(user: ReturnType<typeof userEvent.setup>) {
    await user.type(email(), "ana@oru.example")
    await user.type(password(), "secret")
  }

  it("submits the typed values with the button and with enter", async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<LoginForm onSubmit={onSubmit} />)
    await fill(user)
    await user.click(button())
    expect(onSubmit).toHaveBeenLastCalledWith({ email: "ana@oru.example", password: "secret", remember: false })
    await user.click(screen.getByRole("checkbox", { name: "Keep me signed in" }))
    await user.type(password(), "{Enter}")
    expect(onSubmit).toHaveBeenLastCalledWith({ email: "ana@oru.example", password: "secret", remember: true })
    expect(onSubmit).toHaveBeenCalledTimes(2)
  })

  it("does not submit empty fields and never puts a password in the address bar", async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<LoginForm onSubmit={onSubmit} />)
    await user.click(button())
    expect(onSubmit).not.toHaveBeenCalled()
    expect(email().form?.method).toBe("post")
  })

  it("cannot be submitted twice while pending", async () => {
    const user = userEvent.setup()
    let finish = () => {}
    const onSubmit = vi.fn(() => new Promise<void>((done) => (finish = done)))
    render(<LoginForm onSubmit={onSubmit} />)
    await fill(user)
    await user.dblClick(button())
    fireEvent.submit(email().form!)
    expect(onSubmit).toHaveBeenCalledOnce()
    expect(button().disabled).toBe(true)
    expect(button().textContent).toBe("Signing in…")
    await act(async () => finish())
    expect(button().disabled).toBe(false)
  })

  it("follows the loading prop", () => {
    const onSubmit = vi.fn()
    render(<LoginForm loading onSubmit={onSubmit} />)
    expect(button().disabled).toBe(true)
    fireEvent.submit(email().form!)
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it("shows the app's error and keeps the inputs", async () => {
    const user = userEvent.setup()
    const { rerender } = render(<LoginForm onSubmit={() => {}} />)
    await fill(user)
    rerender(<LoginForm onSubmit={() => {}} error="Email or password is incorrect." />)
    expect(screen.getByRole("alert").textContent).toBe("Email or password is incorrect.")
    expect(email().value).toBe("ana@oru.example")
    expect(password().value).toBe("secret")
  })

  it("explains a request that failed outright, without leaking its message", async () => {
    const user = userEvent.setup()
    render(<LoginForm onSubmit={() => Promise.reject(new Error("ECONNREFUSED 10.0.0.1"))} />)
    await fill(user)
    await user.click(button())
    expect((await screen.findByRole("alert")).textContent).toBe("Could not sign in. Try again.")
    expect(password().value).toBe("secret")
    expect(button().disabled).toBe(false)
  })

  it("stays quiet when the sign in action redirects", async () => {
    const user = userEvent.setup()
    render(<LoginForm onSubmit={() => Promise.reject(Object.assign(new Error(), { digest: "NEXT_REDIRECT;push;/;307;" }))} />)
    await fill(user)
    await user.click(button())
    expect(screen.queryByRole("alert")).toBeNull()
  })

  it("links to password reset through ui-router", async () => {
    const user = userEvent.setup()
    render(<LoginForm onSubmit={() => {}} forgotPasswordHref="/forgot-password" />)
    await user.click(screen.getByRole("link", { name: "Forgot password?" }))
    expect(router.visits).toEqual(["/forgot-password"])
  })
  it("sign-up page shows each error and focuses the first invalid field", async () => {
    const user = userEvent.setup()
    render(<SignUpPage />)
    const email = screen.getByLabelText<HTMLInputElement>("Work email")
    await user.click(screen.getByRole("button", { name: "Create account" }))
    expect(screen.getByText("Enter your work email.")).toBeTruthy()
    expect(screen.getByText("Meet both rules to continue.")).toBeTruthy()
    expect(document.activeElement).toBe(email)
    await user.type(email, "ana@oru.example")
    await user.type(screen.getByLabelText("Password"), "Harbor-2026!")
    expect(screen.queryByText("Enter your work email.")).toBeNull()
    expect(screen.queryByText("Meet both rules to continue.")).toBeNull()
    expect(email.getAttribute("aria-invalid")).toBeNull()
  })

  it.each([
    ["login form", () => <LoginForm onSubmit={() => {}} providers={<Button variant="outline">Continue with Google</Button>} />],
    ["sign-up page", () => <SignUpPage />],
    ["login form block preview", () => <LoginPreview />],
  ])("%s splits providers from email with one labelled separator", (_, Screen) => {
    render(<Screen />)
    expect(screen.getAllByRole("separator")).toHaveLength(1)
    expect(screen.getByRole("separator", { name: "or with email" }).getAttribute("aria-orientation")).toBe("horizontal")
  })
})

describe("block install paths", () => {
  it("keeps every block in its own folder so it never replaces an app's file", () => {
    const blocks = registry.items.filter((item) => item.type === "registry:block")
    expect(blocks).toHaveLength(8)
    for (const { name, files = [] } of blocks)
      expect((files[0] as { target?: string }).target).toBe(`@components/blocks/${name}.tsx`)
  })
})

describe("pagination", () => {
  it.each([
    [1, 1, [1]],
    [1, 0, [1]],
    [4, 24, [1, 2, 3, 4, 5, null, 24]],
    [1, 5, [1, 2, null, 5]],
    [5, 24, [1, null, 4, 5, 6, null, 24]],
    [24, 24, [1, null, 23, 24]],
    [3, 5, [1, 2, 3, 4, 5]],
  ])("ranges page %i of %i", (page, count, expected) => {
    expect(pageRange(page, count)).toEqual(expected)
  })

  it("links to numbers, marks the current page and disables the ends", () => {
    render(<Pagination page={1} pageCount={3} href={(page) => `/p?page=${page}`} />)
    expect(screen.getByRole("link", { name: "Page 1" }).getAttribute("aria-current")).toBe("page")
    expect(screen.getByRole("link", { name: "Page 3" }).getAttribute("href")).toBe("/p?page=3")
    expect(screen.getByText("Previous").closest("span")?.getAttribute("aria-disabled")).toBe("true")
  })

  it("clamps a page outside the range", () => {
    render(<Pagination page={9} pageCount={0} href={(page) => `/p?page=${page}`} />)
    expect(screen.getByRole("link", { name: "Page 1" }).getAttribute("aria-current")).toBe("page")
    expect(screen.queryByRole("link", { name: "Page 0" })).toBeNull()
    expect(screen.getByText("Next").closest("span")?.getAttribute("aria-disabled")).toBe("true")
  })

  it("compact has no numbers", () => {
    render(<Pagination compact page={2} pageCount={9} href={(page) => `/p?page=${page}`} />)
    expect(screen.queryByRole("link", { name: "Page 2" })).toBeNull()
    expect(screen.getByRole("link", { name: /Next/ }).getAttribute("href")).toBe("/p?page=3")
  })
})

describe("date picker", () => {
  it("picks a day and closes", async () => {
    const user = userEvent.setup()
    const change = vi.fn()
    render(<DatePicker aria-label="Start" locale="en" value={new Date(2026, 11, 1)} onValueChange={change} />)
    await user.click(screen.getByRole("button", { name: /^Start/ }))
    await user.click(await screen.findByRole("button", { name: /December 18, 2026/ }))
    expect(change.mock.calls[0][0].getDate()).toBe(18)
    await waitFor(() => expect(screen.queryByRole("grid")).toBeNull())
  })

  it("closes once a range has two different ends", async () => {
    const user = userEvent.setup()
    function Range() {
      const [value, setValue] = useState<DateRange | undefined>()
      return <DateRangePicker aria-label="Period" locale="en" value={value} onValueChange={setValue} />
    }
    render(<Range />)
    await user.click(screen.getByRole("button", { name: /^Period/ }))
    await user.click(await screen.findByRole("button", { name: /December 10, 2026/ }))
    expect(screen.getAllByRole("grid").length).toBeGreaterThan(0)
    await user.click(screen.getByRole("button", { name: /December 20, 2026/ }))
    await waitFor(() => expect(screen.queryByRole("grid")).toBeNull())
  })

  it("docs Field example clears its error once the range has an end", async () => {
    const user = userEvent.setup()
    const { default: DatePickerField } = await import("@/app/(docs)/_docs/date-picker/field")
    render(<DatePickerField />)
    expect(screen.getByText("Pick an end date.")).toBeTruthy()
    await user.click(screen.getByRole("button", { name: /^Promotion period/ }))
    await user.click(await screen.findByRole("button", { name: /December 18, 2026/ }))
    await waitFor(() => expect(screen.queryByText("Pick an end date.")).toBeNull())
  })

  it("keeps range middle days readable", () => {
    render(<Calendar mode="range" defaultMonth={new Date(2026, 11, 1)} selected={{ from: new Date(2026, 11, 10), to: new Date(2026, 11, 20) }} />)
    const day = (name: RegExp) => screen.getByRole("button", { name })
    expect(day(/December 15, 2026/).hasAttribute("data-range-middle")).toBe(true)
    expect(day(/December 10, 2026/).hasAttribute("data-range-start")).toBe(true)
    expect(day(/December 20, 2026/).hasAttribute("data-range-end")).toBe(true)
  })

  it("shows a range", () => {
    render(<DateRangePicker aria-label="Period" locale="en" value={{ from: new Date(2026, 11, 1), to: new Date(2026, 11, 7) }} />)
    // The name is the label, then the shown range; Intl puts thin spaces around the dash.
    expect(screen.getByRole("button", { name: /^Period Dec 1\s–\s7, 2026$/ })).toBeTruthy()
  })
})

describe("layout", () => {
  it.each([
    [undefined, "max-w-5xl"],
    ["wide" as const, "max-w-7xl"],
  ])("app shell width %s", (width, cls) => {
    const { container } = render(<AppShell width={width}>content</AppShell>)
    expect(container.querySelector(`.${cls}`)?.textContent).toContain("content")
  })

  it("sidebar shell width wide", () => {
    const { container } = render(<SidebarShell nav={[{ items: [{ label: "Overview", href: "/" }] }]} width="wide">content</SidebarShell>)
    expect(container.querySelector(".max-w-7xl")?.textContent).toContain("content")
  })

  it("sticks a page header", () => {
    render(<PageHeader sticky><PageHeaderTitle>Orders</PageHeaderTitle></PageHeader>)
    expect(screen.getByRole("heading", { name: "Orders" }).closest("[data-slot=page-header]")?.className).toContain("sticky")
  })

  it("turns the input group red for aria-invalid", () => {
    render(<InputGroup><InputGroupInput aria-label="Price" aria-invalid="true" /></InputGroup>)
    expect(screen.getByRole("group").className).toContain("has-[[aria-invalid=true]]:border-destructive")
  })

  it("reads one control height from the density token", () => {
    expect(theme.css[":root"]["--control-h"]).toBe("1.75rem")
    expect(theme.css['[data-density="comfortable"]']["--control-h"]).toBe("2.25rem")
    for (const name of ["button", "input", "select"]) expect(readFileSync(`registry/ui/${name}.tsx`, "utf8")).toContain("h-(--control-h)")
  })

  it("composes a header and a form with a pinned action bar", () => {
    render(
      <>
        <PageHeader sticky>
          <PageHeaderTitle>Create coupon</PageHeaderTitle>
        </PageHeader>
        <FormPage>
          <FormSection title="Details">field</FormSection>
          <FormActions>
            <button type="submit">Save</button>
          </FormActions>
        </FormPage>
      </>
    )
    expect(screen.getByRole("heading", { level: 1, name: "Create coupon" })).toBeTruthy()
    expect(screen.getByRole("button", { name: "Save" }).parentElement?.className).toContain("sticky")
  })
})

describe("button group", () => {
  it("is a labelled group with orientation, a separator and a text label", () => {
    render(
      <ButtonGroup orientation="vertical" aria-label="Zoom">
        <ButtonGroupText render={<label htmlFor="d" />}>https://</ButtonGroupText>
        <ButtonGroupSeparator orientation="horizontal" />
        <button id="d">Go</button>
      </ButtonGroup>
    )
    const group = screen.getByRole("group", { name: "Zoom" })
    expect(group.getAttribute("data-orientation")).toBe("vertical")
    expect(group.className).toContain("flex-col")
    expect(screen.getByText("https://").tagName).toBe("LABEL")
    expect(screen.getByRole("separator").getAttribute("aria-orientation")).toBe("horizontal")
  })
})
