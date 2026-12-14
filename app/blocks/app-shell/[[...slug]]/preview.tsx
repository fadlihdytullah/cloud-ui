"use client"

import { useActivePath } from "@/lib/ui-router"
import { AppShell } from "@/registry/blocks/app-shell"
import { CloudLogo } from "../../../(docs)/logo"

import { searchItems, settingsNav, tabs } from "./menu"

const projects = [
  { label: "storefront", href: "/blocks/app-shell" },
  { label: "billing-worker", href: "/blocks/app-shell/deployments" },
]

const teams = [
  { label: "Harbor & Pine", href: "/blocks/app-shell" },
  { label: "Oru Studio", href: "/blocks/app-shell/usage" },
]

export function AppShellPreview() {
  const path = useActivePath()
  const title = searchItems.findLast((item) => path === item.href)?.label ?? "Overview"

  return (
    <AppShell
      brand={<CloudLogo size={20} className="shrink-0" />}
      breadcrumbs={[
        { ...teams[0], options: teams },
        { ...projects[0], options: projects },
      ]}
      tabs={tabs}
      subNav={path.startsWith("/blocks/app-shell/settings") ? settingsNav : []}
      searchItems={searchItems}
    >
      <h1 className="text-xl font-semibold tracking-tight">{title}</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        The app fills this area. Menu items, switcher options and search results are props.
      </p>
    </AppShell>
  )
}
