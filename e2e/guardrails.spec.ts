import { readdirSync, readFileSync } from "node:fs"

import AxeBuilder from "@axe-core/playwright"
import { expect, test, type Page } from "@playwright/test"

const registry: { items: { name: string; type: string }[] } = JSON.parse(readFileSync("registry.json", "utf8"))
const dirs = (path: string) => readdirSync(path, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name)

const components = registry.items.filter((item) => item.type === "registry:ui").map((item) => `/docs/${item.name}`)
const screens = [...dirs("app/blocks").map((name) => `/blocks/${name}`), ...dirs("app/examples").map((name) => `/examples/${name}`)]

// Avatar initials picture the person; these account triggers are named for what they open (WCAG 2.5.3 is about text labels).
const avatarTriggers = (path: string) => ['[aria-label^="Account: "]', ...(path === "/docs/dropdown-menu" ? ["[aria-label=Account]"] : [])].join(", ")
const avatarOnly = (page: Page, path: string, target: string) =>
  page
    .locator(target)
    .evaluate(
      (element, selector) =>
        element.matches(selector) && element.textContent?.trim() === element.querySelector("[data-slot=avatar-fallback]")?.textContent?.trim(),
      avatarTriggers(path)
    )

async function seriousViolations(page: Page, path: string, include?: string) {
  const axe = new AxeBuilder({ page })
  const { violations } = await (include ? axe.include(include) : axe).analyze()
  const serious = []
  for (const { id, help, impact, nodes } of violations) {
    if (impact !== "serious" && impact !== "critical") continue
    const targets = []
    for (const node of nodes) {
      const target = node.target.join(" ")
      if (id === "label-content-name-mismatch" && (await avatarOnly(page, path, target))) continue
      targets.push(target)
    }
    if (targets.length) serious.push({ id, help, targets })
  }
  return serious
}

for (const colorScheme of ["light", "dark"] as const) {
  test.describe(`axe, ${colorScheme}`, () => {
    test.use({ colorScheme })

    for (const path of [...components, ...screens, "/examples/customers?tab=invoices"]) {
      test(path, async ({ page }) => {
        await page.goto(path)
        const html = expect(page.locator("html"))
        await (colorScheme === "dark" ? html : html.not).toHaveClass(/\bdark\b/)
        expect(await seriousViolations(page, path)).toEqual([])
      })
    }

    test("/blocks/app-shell command palette", async ({ page }) => {
      await page.goto("/blocks/app-shell")
      // The shortcut listener attaches in an effect after hydration, which can land after the load event goto waits for.
      const palette = page.locator("[data-slot=command-content]")
      await expect(async () => {
        if (!(await palette.isVisible())) await page.keyboard.press("Control+k")
        await expect(palette).toBeVisible({ timeout: 1000 })
      }).toPass()
      await expect(page.getByRole("option").first()).toBeVisible()
      expect(await seriousViolations(page, "/blocks/app-shell", "[data-slot=command-content]")).toEqual([])
    })
  })
}

test.describe("keyboard focus is visible", () => {
  const targets = [
    { path: "/docs/button", name: "button", selector: "[data-demo] button" },
    { path: "/docs/tabs", name: "tab", selector: "[data-demo] [role=tab]" },
    { path: "/docs/switch", name: "switch", selector: "[data-demo] [role=switch]" },
    { path: "/docs/checkbox", name: "checkbox", selector: "[data-demo] [role=checkbox]" },
    { path: "/docs/button", name: "docs link", selector: "nav[aria-label=Documentation] a[href]" },
    { path: "/docs/input", name: "field", selector: "[data-demo] input", ring: true },
  ]

  for (const { path, name, selector, ring } of targets) {
    test(name, async ({ page }) => {
      await page.goto(path)
      let style: { outline: string; width: number; color: string; shadow: string } | null = null
      for (let presses = 0; presses < 300 && !style; presses++) {
        await page.keyboard.press("Tab")
        style = await page.evaluate((selector) => {
          const active = document.activeElement
          if (!active?.matches(selector)) return null
          const computed = getComputedStyle(active)
          return { outline: computed.outlineStyle, width: parseFloat(computed.outlineWidth), color: computed.outlineColor, shadow: computed.boxShadow }
        }, selector)
      }
      expect(style, `Tab never reached ${selector}`).not.toBeNull()
      if (ring) expect(style!.shadow).not.toBe("none")
      else {
        expect(style!.outline).not.toBe("none")
        expect(style!.width).toBeGreaterThan(0)
        expect(style!.color).not.toBe("rgba(0, 0, 0, 0)")
      }
    })
  }
})

test.describe("no horizontal overflow at 390px", () => {
  test.use({ viewport: { width: 390, height: 844 } })

  for (const path of screens) {
    test(path, async ({ page }) => {
      await page.goto(path)
      const { scrollWidth, clientWidth } = await page.evaluate(() => {
        const { scrollWidth, clientWidth } = document.documentElement
        return { scrollWidth, clientWidth }
      })
      expect(scrollWidth).toBeLessThanOrEqual(clientWidth)
    })
  }
})

test.describe("docs text wraps without overflow", () => {
  test("a long email in the form status wraps inside the form", async ({ page }) => {
    await page.goto("/docs/form")
    await page.getByRole("textbox", { name: "Work email" }).first().fill(`${"a".repeat(200)}@example-very-long-domain-name.com`)
    await page.getByRole("button", { name: "Send invite" }).first().click()
    const form = page.locator("form", { has: page.getByRole("status") }).first()
    await expect(form.getByRole("status")).toContainText("Invite sent to")
    expect(await form.evaluate((element) => element.scrollWidth - element.clientWidth)).toBeLessThanOrEqual(0)
  })

  test("an API default such as \"horizontal\" stays on one line", async ({ page }) => {
    await page.goto("/docs/separator")
    const cell = page.locator("[data-slot=table-frame] td:last-child", { hasText: /^"horizontal"$/ }).first()
    const lines = await cell.evaluate((element) => {
      const range = document.createRange()
      range.selectNodeContents(element)
      return new Set([...range.getClientRects()].map((rect) => Math.round(rect.top))).size
    })
    expect(lines).toBe(1)
  })
})
