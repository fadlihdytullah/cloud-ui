import { readdirSync, readFileSync } from "node:fs"

import AxeBuilder from "@axe-core/playwright"
import { expect, test, type Page } from "@playwright/test"

const registry: { items: { name: string; type: string }[] } = JSON.parse(readFileSync("registry.json", "utf8"))
const dirs = (path: string) => readdirSync(path, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name)

const components = registry.items.filter((item) => item.type === "registry:ui").map((item) => `/docs/${item.name}`)
const screens = [...dirs("app/blocks").map((name) => `/blocks/${name}`), ...dirs("app/examples").map((name) => `/examples/${name}`)]

// Avatar initials picture the person; a trigger showing only them is named for what it opens (WCAG 2.5.3 is about text labels).
const avatarOnly = (page: Page, target: string) =>
  page.locator(target).evaluate((element) => element.textContent?.trim() === element.querySelector("[data-slot=avatar-fallback]")?.textContent?.trim())

for (const colorScheme of ["light", "dark"] as const) {
  test.describe(`axe, ${colorScheme}`, () => {
    test.use({ colorScheme })

    for (const path of [...components, ...screens]) {
      test(path, async ({ page }) => {
        await page.goto(path)
        const html = expect(page.locator("html"))
        await (colorScheme === "dark" ? html : html.not).toHaveClass(/\bdark\b/)
        const { violations } = await new AxeBuilder({ page }).analyze()
        const serious = []
        for (const { id, help, impact, nodes } of violations) {
          if (impact !== "serious" && impact !== "critical") continue
          const targets = []
          for (const node of nodes) {
            const target = node.target.join(" ")
            if (id === "label-content-name-mismatch" && (await avatarOnly(page, target))) continue
            targets.push(target)
          }
          if (targets.length) serious.push({ id, help, targets })
        }
        expect(serious).toEqual([])
      })
    }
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
      let style: { outline: string; shadow: string } | null = null
      for (let presses = 0; presses < 300 && !style; presses++) {
        await page.keyboard.press("Tab")
        style = await page.evaluate((selector) => {
          const active = document.activeElement
          if (!active?.matches(selector)) return null
          const computed = getComputedStyle(active)
          return { outline: computed.outlineStyle, shadow: computed.boxShadow }
        }, selector)
      }
      expect(style, `Tab never reached ${selector}`).not.toBeNull()
      if (ring) expect(style!.shadow).not.toBe("none")
      else expect(style!.outline).not.toBe("none")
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
