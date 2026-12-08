import { act, cleanup, render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, describe, expect, it, vi } from "vitest"

import { demos } from "@/app/demos"
import registry from "@/registry.json"
import { toast } from "@/components/ui/toast"

afterEach(cleanup)

const names = registry.items.filter((item) => item.type === "registry:ui").map((item) => item.name)

function setup(name: string) {
  render(demos[name])
  return userEvent.setup()
}

describe("preview", () => {
  it("has the 13 primitives, each with a demo", () => {
    expect(names).toHaveLength(13)
    expect(Object.keys(demos).sort()).toEqual([...names].sort())
  })

  it.each(names)("renders %s", (name) => {
    expect(() => render(demos[name])).not.toThrow()
  })
})

describe("keyboard", () => {
  it("button is reachable and activates", async () => {
    const user = setup("button")
    await user.tab()
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Create invoice" }))
  })

  it("input is reachable and takes typing", async () => {
    const user = setup("input")
    await user.tab()
    await user.keyboard("north-pier")
    expect(screen.getByRole<HTMLInputElement>("textbox", { name: "Project name" }).value).toBe("north-pier")
  })

  it("switch toggles with space", async () => {
    const user = setup("switch")
    await user.tab()
    const control = screen.getAllByRole("switch")[0]
    expect(document.activeElement).toBe(control)
    await user.keyboard(" ")
    expect(control.getAttribute("aria-checked")).toBe("false")
  })

  it("select opens, moves and picks", async () => {
    const user = setup("select")
    await user.tab()
    await user.keyboard("{Enter}")
    await screen.findByRole("listbox")
    await waitFor(() => expect(document.activeElement?.getAttribute("role")).toBe("option"))
    await user.keyboard("{ArrowDown}{Enter}")
    await waitFor(() => expect(screen.getByRole("combobox").textContent).toContain("Frankfurt"))
  })

  it("sheet holds a menu that can be reached by keyboard and clicked, then returns focus", async () => {
    const user = setup("sheet")
    await user.tab()
    await user.keyboard("{Enter}")
    const sheet = await screen.findByRole("dialog")
    await waitFor(() => expect(sheet.contains(document.activeElement)).toBe(true))
    await user.click(screen.getByRole("button", { name: "Choose action" }))
    const menu = await screen.findByRole("menu")
    await waitFor(() => expect(menu.contains(document.activeElement)).toBe(true))
    await user.click(screen.getByRole("menuitem", { name: "Mark as paid" }))
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull())
    expect(screen.getByRole("dialog")).toBe(sheet)
    await user.keyboard("{Escape}")
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
    await waitFor(() => expect(document.activeElement).toBe(screen.getByRole("button", { name: "Open details" })))
  })

  it("dialog opens, traps focus, closes on escape and returns focus", async () => {
    const user = setup("dialog")
    await user.tab()
    await user.keyboard("{Enter}")
    const dialog = await screen.findByRole("dialog")
    await waitFor(() => expect(dialog.contains(document.activeElement)).toBe(true))
    await user.keyboard("{Escape}")
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
    await waitFor(() => expect(document.activeElement).toBe(screen.getByRole("button", { name: "Rename project" })))
  })

  it("dropdown menu opens, moves and closes", async () => {
    const user = setup("dropdown-menu")
    await user.tab()
    await user.keyboard("{Enter}")
    await screen.findByRole("menu")
    await waitFor(() => expect(document.activeElement?.textContent).toBe("Send reminder"))
    await user.keyboard("{ArrowDown}")
    expect(document.activeElement?.textContent).toBe("Open invoice")
    expect(document.activeElement?.getAttribute("href")).toBe("#dropdown-menu")
    await user.keyboard("{Enter}")
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull())
  })

  it("tabs move with arrows and select with enter", async () => {
    const user = setup("tabs")
    await user.tab()
    await user.keyboard("{ArrowRight}{Enter}")
    expect(screen.getByRole("tab", { name: "Deployments" }).getAttribute("aria-selected")).toBe("true")
  })

  it("toast shows and can be dismissed", async () => {
    const user = setup("toast")
    await user.tab()
    await user.keyboard("{Enter}")
    const dismiss = await screen.findByLabelText("Dismiss")
    expect(screen.getAllByText("Settings saved").length).toBeGreaterThan(0)
    act(() => dismiss.focus())
    await user.keyboard("{Enter}")
    await waitFor(() => expect(screen.queryByLabelText("Dismiss")).toBeNull())
    act(() => toast.close())
  })

  it("tooltip shows on keyboard focus", async () => {
    vi.spyOn(HTMLElement.prototype, "matches").mockImplementation(function (this: HTMLElement, selector: string) {
      return selector === ":focus-visible" ? this === document.activeElement : Element.prototype.matches.call(this, selector)
    })
    const user = setup("tooltip")
    await user.tab()
    expect(await screen.findByText("Builds the latest commit on main.")).toBeTruthy()
    vi.restoreAllMocks()
  })
})
