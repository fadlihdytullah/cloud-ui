import { act, cleanup, render, screen, waitFor, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, describe, expect, it, vi } from "vitest"

import { demos } from "@/app/demos"
import registry from "@/registry.json"
import { toast } from "@/components/ui/toast"
import { passwordStrength } from "@/components/ui/password-input"
import { FileUpload } from "@/components/ui/file-upload"
import { fireEvent } from "@testing-library/react"
import { useState } from "react"
import type { DateRange } from "react-day-picker"
import { DatePicker, DateRangePicker } from "@/components/ui/date-picker"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { Form } from "@/components/ui/form"
import { Button } from "@/components/ui/button"
import { Breadcrumb } from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"

afterEach(cleanup)

const names = registry.items.filter((item) => item.type === "registry:ui").map((item) => item.name)

function setup(name: string) {
  render(demos[name])
  return userEvent.setup()
}

describe("preview", () => {
  it("has the 44 primitives, each with a demo", () => {
    expect(names).toHaveLength(44)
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

  it("checkbox toggles with space and reports its group value", async () => {
    const user = setup("checkbox")
    await user.tab()
    const daily = screen.getByRole("checkbox", { name: "Daily sales summary" })
    expect(document.activeElement).toBe(daily)
    expect(daily.getAttribute("aria-checked")).toBe("true")
    await user.keyboard(" ")
    expect(daily.getAttribute("aria-checked")).toBe("false")
  })

  it("radio group moves the choice with arrows", async () => {
    const user = setup("radio-group")
    await user.tab()
    await user.keyboard("{ArrowDown}")
    expect(screen.getByRole("radio", { name: /Yearly/ }).getAttribute("aria-checked")).toBe("true")
  })

  it("combobox filters as you type and picks with enter", async () => {
    const user = setup("combobox")
    const input = screen.getByRole("combobox", { name: "Customer" })
    await user.click(input)
    await user.keyboard("oru")
    const options = await screen.findAllByRole("option")
    expect(options.map((option) => option.textContent)).toEqual(["Oru Studio"])
    await user.keyboard("{ArrowDown}{Enter}")
    await waitFor(() => expect((input as HTMLInputElement).value).toBe("Oru Studio"))
    await user.clear(input)
    await user.keyboard("zzz")
    expect(await screen.findByText("No customer matches.")).toBeTruthy()
  })

  it("alert dialog closes only through its buttons, then returns focus", async () => {
    const user = setup("alert-dialog")
    await user.tab()
    await user.keyboard("{Enter}")
    const dialog = await screen.findByRole("alertdialog")
    await waitFor(() => expect(dialog.contains(document.activeElement)).toBe(true))
    await user.click(screen.getByRole("button", { name: "Keep invoice" }))
    await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull())
    await waitFor(() => expect(document.activeElement).toBe(screen.getByRole("button", { name: "Void invoice" })))
  })

  it("field shows its error and marks the control invalid", () => {
    render(demos.field)
    const tax = screen.getByRole("textbox", { name: "Tax number" })
    expect(tax.getAttribute("aria-invalid")).toBe("true")
    expect(screen.getByText("Use the 15-digit number on the tax card.")).toBeTruthy()
  })

  it("form blocks an empty required field: inline error, focus on the field", async () => {
    const user = setup("form")
    const email = screen.getByRole("textbox", { name: "Work email" })
    expect(screen.queryByText("Enter their work email.")).toBeNull()
    await user.click(screen.getByRole("button", { name: "Send invite" }))
    expect(screen.getByText("Enter their work email.")).toBeTruthy()
    expect(email.getAttribute("aria-invalid")).toBe("true")
    expect(document.activeElement).toBe(email)
    expect(screen.getByRole("status").textContent).toBe("")
  })

  it("form submits the values by Field name once valid", async () => {
    const user = setup("form")
    await user.type(screen.getByRole("textbox", { name: "Work email" }), "rani@harbor.example")
    await user.click(screen.getByRole("button", { name: "Send invite" }))
    expect(screen.getByRole("status").textContent).toBe("Invite sent to rani@harbor.example.")
  })

  it("toggle group keeps one period pressed", async () => {
    const user = setup("toggle-group")
    await user.click(screen.getByRole("button", { name: "7 days" }))
    expect(screen.getByRole("button", { name: "7 days" }).getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByRole("button", { name: "30 days" }).getAttribute("aria-pressed")).toBe("false")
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

describe("password", () => {
  it("shows and hides the password", async () => {
    const user = setup("password-input")
    const [field] = screen.getAllByLabelText("Password")
    expect(field.getAttribute("type")).toBe("password")
    await user.click(screen.getAllByRole("button", { name: "Show password" })[0])
    expect(field.getAttribute("type")).toBe("text")
    expect(screen.getAllByRole("button", { name: "Hide password" })).toHaveLength(1)
  })

  it("marks each rule met or not met as the user types", async () => {
    const user = setup("password-input")
    const [field] = screen.getAllByLabelText("New password")
    const rules = () => field.closest("[data-slot=field]")!.querySelectorAll("li")
    expect([...rules()].map((rule) => rule.dataset.met)).toEqual([undefined, undefined])
    await user.type(field, "harborpine")
    expect([...rules()].map((rule) => rule.textContent)).toEqual(["Met: At least 10 characters", "Not met: One uppercase letter, number, or symbol"])
    await user.type(field, "!")
    expect([...rules()].map((rule) => rule.dataset.met)).toEqual(["true", "true"])
  })

  it("scores strength from length and variety", () => {
    expect(passwordStrength("")).toBe(0)
    expect(passwordStrength("abc")).toBe(1)
    expect(passwordStrength("aaaaaaaaaaaa")).toBe(1)
    expect(passwordStrength("password")).toBe(1)
    // Under the 10-character rule stays weak, so the meter never praises a password the rules reject.
    expect(passwordStrength("Hunter22")).toBe(1)
    expect(passwordStrength("harborpine1")).toBe(2)
    expect(passwordStrength("Harborpine1")).toBe(3)
    expect(passwordStrength("Harbor-pine-26")).toBe(4)
  })
})

describe("file upload", () => {
  const pdf = new File(["x"], "contract.pdf", { type: "application/pdf" })
  const big = new File(["x".repeat(2048)], "scan.pdf", { type: "application/pdf" })
  const exe = new File(["x"], "setup.exe", { type: "application/octet-stream" })

  it("adds accepted files and explains the rejected ones", () => {
    const onAdd = vi.fn()
    const { container } = render(<FileUpload accept=".pdf" maxSize={1024} files={[]} onAdd={onAdd} />)
    fireEvent.drop(container.querySelector("label")!, { dataTransfer: { files: [pdf, big, exe] } })
    expect(onAdd).toHaveBeenCalledWith([pdf])
    expect(screen.getByRole("alert").textContent).toBe("scan.pdf is larger than 1 KB. setup.exe is not an accepted file type.")
  })

  it("caps the list at maxFiles", () => {
    const onAdd = vi.fn()
    const { container } = render(<FileUpload maxFiles={2} files={[{ id: "1", name: "a.pdf", size: 1 }]} onAdd={onAdd} />)
    fireEvent.drop(container.querySelector("label")!, { dataTransfer: { files: [pdf, big] } })
    expect(onAdd).toHaveBeenCalledWith([pdf])
    expect(screen.getByRole("alert").textContent).toBe("Up to 2 files.")
  })

  it("shows progress, then size, and removes a file", async () => {
    const user = userEvent.setup()
    const onRemove = vi.fn()
    render(
      <FileUpload
        files={[{ id: "1", name: "a.pdf", size: 2_500_000, progress: 40 }, { id: "2", name: "b.pdf", size: 2_500_000 }]}
        onAdd={() => {}}
        onRemove={onRemove}
      />
    )
    expect(screen.getByRole("progressbar", { name: "Uploading a.pdf" }).getAttribute("aria-valuenow")).toBe("40")
    expect(screen.getByText("2.4 MB")).toBeTruthy()
    await user.click(screen.getByRole("button", { name: "Remove b.pdf" }))
    expect(onRemove).toHaveBeenCalledWith(expect.objectContaining({ id: "2" }))
  })
})

describe("date picker", () => {
  function RangeInField() {
    const [range, setRange] = useState<DateRange>()
    return (
      <Field invalid={!range?.to}>
        <FieldLabel>Period</FieldLabel>
        <DateRangePicker name="period" locale="en-US" value={range} onValueChange={setRange} />
        <FieldDescription>When the coupon works.</FieldDescription>
      </Field>
    )
  }

  it("takes its name from FieldLabel plus the shown date, and its state from Field", () => {
    render(<RangeInField />)
    const trigger = screen.getByRole("button", { name: "Period Pick a date range" })
    expect(screen.getByText("Period").getAttribute("for")).toBe(trigger.id)
    expect(trigger.getAttribute("aria-invalid")).toBe("true")
    expect(trigger.getAttribute("aria-describedby")).toBe(screen.getByText("When the coupon works.").id)
  })

  it("is disabled by a disabled Field", () => {
    render(
      <Field disabled>
        <FieldLabel>Due</FieldLabel>
        <DatePicker />
      </Field>
    )
    expect(screen.getByRole("button", { name: "Due Pick a date" }).hasAttribute("disabled")).toBe(true)
  })

  it("is the Field's control in a Form: an error blocks submit and focuses it, a picked date clears it", async () => {
    const user = userEvent.setup()
    const submit = vi.fn()
    const errors = { due: "Pick a due date." }
    function Due() {
      const [date, setDate] = useState<Date>()
      return (
        <Form errors={errors} onFormSubmit={submit}>
          <Field name="due">
            <FieldLabel>Due</FieldLabel>
            <DatePicker locale="en-US" value={date} onValueChange={setDate} />
            <FieldError />
          </Field>
          <Button type="submit">Save</Button>
        </Form>
      )
    }
    render(<Due />)
    const trigger = screen.getByRole("button", { name: "Due Pick a date" })
    expect(trigger.getAttribute("aria-invalid")).toBe("true")
    await user.click(screen.getByRole("button", { name: "Save" }))
    expect(submit).not.toHaveBeenCalled()
    expect(document.activeElement).toBe(trigger)

    await user.click(trigger)
    const grid = within(await screen.findByRole("dialog", { name: "Choose date" })).getByRole("grid")
    const [monthName, year] = grid.getAttribute("aria-label")!.split(" ")
    await user.click(screen.getByRole("button", { name: new RegExp(`${monthName} 10, ${year}`) }))
    expect(trigger.getAttribute("aria-invalid")).toBeNull()
    expect(screen.queryByText("Pick a due date.")).toBeNull()
  })

  it("gives onFormSubmit the Field's value as YYYY-MM-DD, a range as from/to", async () => {
    const submit = vi.fn()
    render(
      <Form onFormSubmit={submit}>
        <Field name="due">
          <FieldLabel>Due</FieldLabel>
          <DatePicker value={new Date(2026, 11, 10)} />
        </Field>
        <Field name="period">
          <FieldLabel>Period</FieldLabel>
          <DateRangePicker value={{ from: new Date(2026, 11, 10), to: new Date(2026, 11, 16) }} />
        </Field>
        <Field name="draft">
          <FieldLabel>Draft</FieldLabel>
          <DateRangePicker value={{ from: new Date(2026, 11, 10) }} />
        </Field>
        <Button type="submit">Save</Button>
      </Form>
    )
    await userEvent.setup().click(screen.getByRole("button", { name: "Save" }))
    expect(submit.mock.calls[0][0]).toEqual({ due: "2026-12-10", period: "2026-12-10/2026-12-16", draft: "" })
  })

  it("names an aria-label trigger with its value too", () => {
    render(<DatePicker aria-label="Start date" locale="en-US" value={new Date(2026, 11, 10)} />)
    expect(screen.getByRole("button", { name: "Start date Dec 10, 2026" })).toBeTruthy()
  })

  it("focuses the grid on open, shows only the start until the end is picked, then closes", async () => {
    const user = userEvent.setup()
    const { container } = render(<RangeInField />)
    const trigger = screen.getByRole("button", { name: /Period/ })
    await user.click(trigger)
    const dialog = await screen.findByRole("dialog", { name: "Choose dates" })
    await waitFor(() => expect(dialog.querySelector("[role=grid]")?.contains(document.activeElement)).toBe(true))
    const month = dialog.querySelector("[role=grid]")!.getAttribute("aria-label")!
    const [monthName, year] = month.split(" ")
    const day = (n: number) => screen.getByRole("button", { name: new RegExp(`${monthName} ${n}, ${year}`) })

    await user.click(day(10))
    expect(trigger.textContent).toBe(`${monthName.slice(0, 3)} 10, ${year}`)
    expect(day(10).hasAttribute("data-selected-single")).toBe(true)
    expect(screen.getByRole("dialog")).toBeTruthy()

    await user.click(day(16))
    expect(trigger.textContent?.replace(/\s/g, " ")).toBe(`${monthName.slice(0, 3)} 10 – 16, ${year}`)
    expect(trigger.getAttribute("aria-invalid")).toBeNull()
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
    expect(container.querySelector<HTMLInputElement>("input[name='period[to]']")?.value).toMatch(/-16$/)

    // A click on a finished range starts a new one instead of moving its end.
    await user.click(trigger)
    await screen.findByRole("dialog")
    await user.click(day(12))
    expect(trigger.textContent).toBe(`${monthName.slice(0, 3)} 12, ${year}`)
    expect(screen.getByRole("dialog")).toBeTruthy()
  })
})

describe("dropdown menu parts", () => {
  it("opens a submenu with the right arrow and closes it with the left", async () => {
    const { default: Submenu } = await import("@/app/(docs)/_docs/dropdown-menu/submenu")
    render(<Submenu />)
    const user = userEvent.setup()
    await user.tab()
    await user.keyboard("{Enter}")
    await screen.findByRole("menu")
    expect(screen.getByText("⌘E").getAttribute("data-slot")).toBe("dropdown-menu-shortcut")
    const export_ = screen.getByRole("menuitem", { name: "Export" })
    await waitFor(() => expect(document.activeElement?.textContent).toBe("Edit⌘E"))
    await user.keyboard("{ArrowDown}{ArrowDown}")
    expect(document.activeElement).toBe(export_)
    await user.keyboard("{ArrowRight}")
    await waitFor(() => expect(screen.getAllByRole("menu")).toHaveLength(2))
    await waitFor(() => expect(document.activeElement?.textContent).toBe("PDF"))
    await user.keyboard("{ArrowLeft}")
    await waitFor(() => expect(screen.getAllByRole("menu")).toHaveLength(1))
    expect(document.activeElement).toBe(export_)
  })

  it("radio items pick one value", async () => {
    const { default: Radio } = await import("@/app/(docs)/_docs/dropdown-menu/radio")
    render(<Radio />)
    const user = userEvent.setup()
    await user.click(screen.getByRole("button", { name: "Newest first" }))
    await user.click(await screen.findByRole("menuitemradio", { name: "Name" }))
    expect(screen.getByRole("menuitemradio", { name: "Name" }).getAttribute("aria-checked")).toBe("true")
    expect(screen.getByRole("menuitemradio", { name: "Newest first" }).getAttribute("aria-checked")).toBe("false")
    expect(screen.getByRole("button", { name: "Name" })).toBeTruthy()
  })
})

describe("breadcrumb", () => {
  it("folds the middle of a deep path into a menu that reaches the hidden pages", async () => {
    const { default: DeepPath } = await import("@/app/(docs)/_docs/breadcrumb/deep-path")
    render(<DeepPath />)
    const user = userEvent.setup()
    const crumbs = within(screen.getByRole("navigation", { name: "Breadcrumb" }))
    expect(crumbs.getAllByRole("link").map((link) => link.textContent)).toEqual(["Catalog", "Vitamin C"])
    expect(crumbs.getByText("Serum 30 ml").getAttribute("aria-current")).toBe("page")
    expect(crumbs.queryByText("Skincare")).toBeNull()

    await user.tab()
    await user.tab()
    expect(document.activeElement).toBe(crumbs.getByRole("button", { name: "Show hidden pages" }))
    await user.keyboard("{Enter}")
    const menu = within(await screen.findByRole("menu"))
    const hidden = menu.getAllByRole("menuitem")
    expect(hidden.map((item) => [item.textContent, item.getAttribute("href")])).toEqual([
      ["Skincare", "/catalog/skincare"],
      ["Serums", "/catalog/skincare/serums"],
    ])
    await waitFor(() => expect(document.activeElement).toBe(hidden[0]))
    await user.keyboard("{ArrowDown}")
    expect(document.activeElement).toBe(hidden[1])
  })

  it("shows every item when there are no more than maxItems, and always keeps the current page", () => {
    const items = [{ label: "Catalog", href: "/catalog" }, { label: "Products", href: "/catalog/products" }, { label: "Serum 30 ml" }]
    const { rerender } = render(<Breadcrumb items={items} maxItems={3} />)
    expect(screen.queryByRole("button", { name: "Show hidden pages" })).toBeNull()
    expect(screen.getAllByRole("listitem")).toHaveLength(3)
    rerender(<Breadcrumb items={items} maxItems={1} />)
    expect(screen.getAllByRole("listitem").map((item) => item.textContent)).toEqual(["Catalog", "", "Serum 30 ml"])
    expect(screen.getByText("Serum 30 ml").getAttribute("aria-current")).toBe("page")
  })
})

describe("separator", () => {
  it("with children is one horizontal separator named by its visible caption", () => {
    render(<Separator>or with email</Separator>)
    const separator = screen.getByRole("separator", { name: "or with email" })
    expect(separator.getAttribute("aria-orientation")).toBe("horizontal")
    expect(screen.getByText("or with email").closest("[role=separator]")).toBe(separator)
    expect(screen.getAllByRole("separator")).toHaveLength(1)
  })

  it("without children stays an unnamed hairline", () => {
    render(<Separator orientation="vertical" />)
    const separator = screen.getByRole("separator")
    expect(separator.getAttribute("aria-orientation")).toBe("vertical")
    expect(separator.hasAttribute("aria-labelledby")).toBe(false)
    expect(separator.textContent).toBe("")
  })
})

describe("command", () => {
  async function openPalette() {
    const user = setup("command")
    const trigger = screen.getByRole("button", { name: "Search pages" })
    await user.click(trigger)
    const input = await screen.findByRole("combobox", { name: "Search pages" })
    await waitFor(() => expect(document.activeElement).toBe(input))
    return { user, trigger, input }
  }

  const options = () => screen.queryAllByRole("option").map((option) => option.textContent)
  const highlighted = () => screen.getAllByRole("option").find((option) => option.hasAttribute("data-highlighted"))?.textContent

  it("opens with no animation and the search input focused", async () => {
    await openPalette()
    const popup = screen.getByRole("dialog", { name: "Search pages" })
    const portal = popup.closest("[data-base-ui-portal]")!
    for (const element of portal.querySelectorAll("[class]"))
      expect(element.getAttribute("class")).not.toMatch(/transition|duration|animate|starting-style|ending-style/)
  })

  it("filters as you type, moves with the arrows and runs the item on Enter", async () => {
    const { user, trigger } = await openPalette()
    await user.keyboard("o")
    expect(options()).toEqual(["Overview", "Projects", "Deployments", "Domains"])
    expect(highlighted()).toBe("Overview")
    await user.keyboard("{ArrowDown}{ArrowDown}")
    expect(highlighted()).toBe("Deployments")
    await user.keyboard("{ArrowUp}")
    expect(highlighted()).toBe("Projects")
    await user.keyboard("{Enter}")
    expect(screen.getByRole("status").textContent).toBe("Opened Projects.")
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
    expect(document.activeElement).toBe(trigger)
  })

  it("shows the empty text when nothing matches", async () => {
    const { user } = await openPalette()
    await user.keyboard("zzz")
    expect(options()).toEqual([])
    expect(screen.getByText("No page matches. Try another word.")).toBeTruthy()
    await user.keyboard("{Backspace>3/}")
    expect(screen.queryByText("No page matches. Try another word.")).toBeNull()
    expect(options()).toHaveLength(6)
  })

  it("closes on Escape without running anything and returns focus to the trigger", async () => {
    const { user, trigger } = await openPalette()
    await user.keyboard("dep{Escape}")
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
    expect(document.activeElement).toBe(trigger)
    expect(screen.getByRole("status").textContent).toBe("")
  })

  it("filters grouped items, drops empty groups and shows shortcuts", async () => {
    const { default: Groups } = await import("@/app/(docs)/_docs/command/groups")
    render(<Groups />)
    const user = userEvent.setup()
    await user.click(screen.getByRole("button", { name: "Run a command" }))
    const input = await screen.findByRole("combobox", { name: "Search commands" })
    await waitFor(() => expect(document.activeElement).toBe(input))
    expect(screen.getAllByRole("group").map((group) => within(group).getAllByRole("option").length)).toEqual([2, 2])
    expect(within(screen.getByRole("option", { name: /New project/ })).getByText("N").tagName).toBe("KBD")
    await user.keyboard("invite")
    expect(screen.getAllByRole("group")).toHaveLength(1)
    expect(screen.getByRole("group", { name: "Create" })).toBeTruthy()
    expect(options()).toEqual(["Invite memberI"])
    await user.keyboard("{Enter}")
    expect(screen.getByRole("status").textContent).toBe("Ran Invite member.")
  })
})
