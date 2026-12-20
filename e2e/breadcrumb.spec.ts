import { expect, test } from "@playwright/test"

test("breadcrumb stays on one line and truncates the parents before the current page", async ({ page }) => {
  await page.goto("/docs/breadcrumb")
  const nav = page.locator("#example-deep-path nav[aria-label=Breadcrumb]")
  const at = (width: number) =>
    nav.evaluate((element, width) => {
      element.style.width = `${width}px`
      const items = [...element.querySelectorAll("li")]
      const clipped = (li: Element) => {
        const text = li.querySelector("a, [aria-current]")!
        return text.scrollWidth > text.clientWidth
      }
      return {
        lines: new Set(items.map((li) => Math.round(li.getBoundingClientRect().top + li.getBoundingClientRect().height / 2))).size,
        overflow: element.scrollWidth > element.clientWidth,
        parentsClipped: items.filter((li) => li.querySelector("a")).map(clipped),
        currentClipped: clipped(items.at(-1)!),
      }
    }, width)

  expect(await at(600)).toEqual({ lines: 1, overflow: false, parentsClipped: [false, false], currentClipped: false })
  expect(await at(240)).toEqual({ lines: 1, overflow: false, parentsClipped: [true, true], currentClipped: false })
  expect(await at(120)).toEqual({ lines: 1, overflow: false, parentsClipped: [true, true], currentClipped: true })
})
