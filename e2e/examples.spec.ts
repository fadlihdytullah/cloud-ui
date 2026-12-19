import { expect, test } from "@playwright/test"

test("examples/projects pages through ?page= with the Pagination links", async ({ page }) => {
  await page.goto("/examples/projects")
  await expect(page.getByText("1–5 of 8")).toBeVisible()
  await page.getByRole("link", { name: "Next" }).click()
  await expect(page).toHaveURL(/\/examples\/projects\?page=2$/)
  await expect(page.getByText("6–8 of 8")).toBeVisible()
  await expect(page.getByRole("link", { name: "docs-site" })).toBeVisible()
  await page.getByRole("link", { name: "Previous" }).click()
  await expect(page.getByText("1–5 of 8")).toBeVisible()
})

test("examples/customers opens overdue invoices in the data table and filters through the address", async ({ page }) => {
  await page.goto("/examples/customers")
  await page.getByRole("link", { name: "Open overdue invoices" }).click()
  await expect(page.getByRole("tab", { name: /Invoices/ })).toHaveAttribute("aria-selected", "true")
  const rows = page.getByRole("table", { name: "Invoices for Oru Studio" }).getByRole("row")
  await expect(rows).toHaveCount(2)
  await expect(rows.nth(1)).toContainText("INV-0151")
  await page.getByRole("combobox", { name: "Status" }).click()
  await page.getByRole("option", { name: "Paid" }).click()
  await expect(page).toHaveURL(/\/examples\/customers\?tab=invoices&status=paid$/)
  await expect(rows).toHaveCount(3)
  await expect(page.getByRole("tab", { name: /Invoices/ })).toHaveAttribute("aria-selected", "true")
})
