"use client"

import { useActivePath } from "@/lib/ui-router"
import { Skeleton } from "@/components/ui/skeleton"
import { AppShell } from "@/registry/blocks/app-shell"
import { UserMenu } from "@/registry/blocks/user-menu"
import { CloudLogo } from "../../../(docs)/logo"

import { previewUser, previewUserItems } from "../../user-menu/preview"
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
      actions={<UserMenu variant="avatar" user={previewUser} items={previewUserItems} onSignOut={() => {}} />}
    >
      <h1 className="text-xl font-semibold tracking-tight">{title}</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        The app fills this area. Menu items, switcher options, search results and the account menu are props.
      </p>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {[0, 1, 2].map((key) => (
          <Skeleton key={key} className="h-24 rounded-lg" />
        ))}
      </div>
      <Skeleton className="mt-3 h-64 rounded-xl" />
    </AppShell>
  )
}
