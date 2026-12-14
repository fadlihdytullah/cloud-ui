"use client"

import { BoxIcon, HomeIcon, ReceiptIcon, SettingsIcon, UsersIcon } from "lucide-react"

import { Skeleton } from "@/components/ui/skeleton"
import { SidebarShell } from "@/registry/blocks/sidebar-shell"
import { UserMenu } from "@/registry/blocks/user-menu"

import { CloudLogo } from "../../(docs)/logo"
import { previewUser, previewUserItems } from "../user-menu/preview"

export function SidebarPreview() {
  return (
    <SidebarShell
      brand={
        <span className="flex items-center gap-2 px-1.5 text-sm font-semibold">
          <CloudLogo size={18} />
          Ledger
        </span>
      }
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
      footer={<UserMenu user={previewUser} items={previewUserItems} onSignOut={() => {}} />}
      breadcrumbs={[{ label: "Ledger", href: "/blocks/sidebar-shell" }, { label: "Home" }]}
    >
      <h1 className="text-xl font-semibold tracking-tight">Home</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        The app fills this area. Sections, icons, counts and the account menu are props. A full example is under Sample pages, Customers.
      </p>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {[0, 1, 2].map((key) => (
          <Skeleton key={key} className="h-24 rounded-lg" />
        ))}
      </div>
      <Skeleton className="mt-3 h-64 rounded-xl" />
    </SidebarShell>
  )
}
