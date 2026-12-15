"use client"

import type { ReactNode } from "react"

import { BellIcon } from "lucide-react"

import { AppLink, useNavigate } from "@/lib/ui-router"
import { AppShell, type NavSection } from "@/components/blocks/app-shell"
import { UserMenu } from "@/components/blocks/user-menu"

import { AppLogo } from "@/components/pages/logo"
import { ThemeToggle } from "@/components/pages/theme-toggle"

const root = "/examples"

const tabs = [
  { label: "Overview", href: `${root}/dashboard` },
  { label: "Projects", href: `${root}/projects` },
  { label: "Settings", href: `${root}/settings` },
]

export const settingsNav: NavSection[] = [
  {
    label: "Workspace",
    items: [
      { label: "General", href: `${root}/settings` },
      { label: "Members", href: `${root}/settings/members` },
      { label: "Usage", href: `${root}/settings/usage` },
    ],
  },
  { label: "Account", items: [{ label: "Notifications", href: `${root}/settings/notifications` }] },
]

const teams = [
  { label: "Harbor & Pine", href: `${root}/dashboard` },
  { label: "Oru Studio", href: `${root}/dashboard?team=oru` },
]

const searchItems = [...tabs, ...settingsNav.flatMap((section) => section.items).slice(1)]

export function ExampleShell({ subNav, children }: { subNav?: NavSection[]; children: ReactNode }) {
  const navigate = useNavigate()
  return (
    <AppShell
      brand={
        <AppLink
          href="/examples/dashboard"
          aria-label="Harbor home"
          className="grid size-7 shrink-0 place-items-center rounded-md outline-none hover:bg-hover focus-visible:outline-2 focus-visible:outline-ring"
        >
          <AppLogo size={20} />
        </AppLink>
      }
      breadcrumbs={[{ ...teams[0], options: teams }]}
      tabs={tabs}
      subNav={subNav}
      searchItems={searchItems}
      actions={
        <>
          <ThemeToggle />
          <UserMenu
            variant="avatar"
            user={{ name: "Rani Wulandari", email: "rani@harbor.example" }}
            items={[{ label: "Notifications", href: `${root}/settings/notifications`, icon: <BellIcon /> }]}
            onSignOut={() => navigate(`${root}/sign-in`)}
          />
        </>
      }
    >
      {children}
    </AppShell>
  )
}

export function PageHeader({ title, description, actions }: { title: string; description?: string; actions?: ReactNode }) {
  return (
    <header className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div className="flex min-w-0 flex-col gap-1">
        <h1 className="text-xl font-semibold tracking-tight">{title}</h1>
        {description && <p className="text-sm text-muted-foreground">{description}</p>}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </header>
  )
}
