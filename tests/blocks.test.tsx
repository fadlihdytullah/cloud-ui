import type { ComponentProps, MouseEvent } from "react"
import { cleanup, render, screen, waitFor, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { AppShell } from "@/registry/blocks/app-shell"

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
  useActivePath: () => router.path,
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
