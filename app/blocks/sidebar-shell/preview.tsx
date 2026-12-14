"use client"

import { BoxIcon, HomeIcon, ReceiptIcon, SettingsIcon, UsersIcon } from "lucide-react"

import { SidebarShell } from "@/registry/blocks/sidebar-shell"

export function SidebarPreview() {
  return (
    <SidebarShell
      brand={<span className="px-1.5 text-sm font-semibold">Ledger</span>}
      nav={[
        { items: [{ label: "Home", href: "/blocks/sidebar-shell", icon: <HomeIcon /> }] },
        {
          label: "Sales",
          items: [
            { label: "Customers", href: "/blocks/sidebar-shell/customers", icon: <UsersIcon />, badge: 128 },
            { label: "Invoices", href: "/blocks/sidebar-shell/invoices", icon: <ReceiptIcon />, badge: 12 },
            { label: "Products", href: "/blocks/sidebar-shell/products", icon: <BoxIcon /> },
          ],
        },
        { items: [{ label: "Settings", href: "/blocks/sidebar-shell/settings", icon: <SettingsIcon /> }] },
      ]}
      breadcrumbs={[{ label: "Ledger", href: "/blocks/sidebar-shell" }, { label: "Home" }]}
    >
      <h1 className="text-xl font-semibold tracking-tight">Home</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        The app fills this area. Sections, icons and counts are props. A full example is under Sample pages, Customers.
      </p>
    </SidebarShell>
  )
}
