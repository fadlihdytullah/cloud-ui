"use client"

import { Suspense, useState, type ReactNode } from "react"
import { MenuIcon, PanelLeftDashedIcon, PanelLeftIcon } from "lucide-react"

import { AppLink, useActivePath } from "@/lib/ui-router"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"

type SidebarItem = { label: string; href: string; icon?: ReactNode; badge?: ReactNode }
type SidebarSection = { label?: string; items: SidebarItem[] }
type Crumb = { label: string; href?: string }

type SidebarShellProps = {
  brand?: ReactNode
  nav: SidebarSection[]
  bottomNav?: SidebarItem[]
  footer?: ReactNode
  breadcrumbs?: Crumb[]
  actions?: ReactNode
  children: ReactNode
}

const pathOf = (href: string) => href.split(/[?#]/)[0].replace(/(.)\/$/, "$1")

function activeHref(items: SidebarItem[], path: string) {
  return items
    .filter(({ href }) => path === pathOf(href) || (pathOf(href) !== "/" && path.startsWith(`${pathOf(href)}/`)))
    .sort((a, b) => pathOf(b.href).length - pathOf(a.href).length)[0]?.href
}

function PathReader({ render }: { render: (path: string) => ReactNode }) {
  return render(useActivePath())
}

const withActivePath = (render: (path: string) => ReactNode) => (
  <Suspense fallback={render("")}>
    <PathReader render={render} />
  </Suspense>
)

function SidebarNav({ sections, label, onNavigate }: { sections: SidebarSection[]; label: string; onNavigate?: () => void }) {
  const items = sections.flatMap((section) => section.items)

  return withActivePath((path) => {
    const active = activeHref(items, path)
    return (
      <nav aria-label={label} className="flex flex-col gap-5">
        {sections.map((section, index) => (
          <div key={section.label ?? index} className="flex flex-col gap-0.5">
            {section.label && <p className="px-2 pb-1 text-xs font-medium text-muted-foreground">{section.label}</p>}
            <ul className="flex flex-col gap-px">
              {section.items.map((item) => (
                <li key={item.href}>
                  <AppLink
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={item.href !== active ? undefined : pathOf(item.href) === path ? "page" : "true"}
                    className="group flex h-8 items-center gap-2.5 rounded-md px-2 text-sm text-muted-foreground transition-colors duration-150 outline-none hover:bg-hover hover:text-foreground hover:duration-0 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring aria-[current]:bg-pressed aria-[current]:font-medium aria-[current]:text-foreground max-md:pointer-coarse:h-10 [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0"
                  >
                    {item.icon}
                    <span className="min-w-0 flex-1 truncate">{item.label}</span>
                    {item.badge != null && (
                      <span className="text-xs text-muted-foreground tabular-nums group-aria-[current]:text-foreground">{item.badge}</span>
                    )}
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    )
  })
}

function SidebarBody({ brand, nav, bottomNav, footer, onNavigate }: Pick<SidebarShellProps, "brand" | "nav" | "bottomNav" | "footer"> & { onNavigate?: () => void }) {
  return (
    <div className="flex h-full flex-col gap-4">
      {brand && <div className="flex h-9 shrink-0 items-center px-1 [[data-slot=sheet-content]_&]:pr-9">{brand}</div>}
      <div className="-mx-2 min-h-0 flex-1 overflow-y-auto px-2 [scrollbar-color:var(--pressed)_transparent] [scrollbar-width:none] hover:[scrollbar-width:thin]">
        <SidebarNav sections={nav} label="Main" onNavigate={onNavigate} />
      </div>
      {bottomNav?.length ? <SidebarNav sections={[{ items: bottomNav }]} label="Secondary" onNavigate={onNavigate} /> : null}
      {footer && <div className="shrink-0">{footer}</div>}
    </div>
  )
}

function SidebarShell({ brand, nav, bottomNav, footer, breadcrumbs = [], actions, children }: SidebarShellProps) {
  const [open, setOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  const body = { brand, nav, bottomNav, footer }

  return (
    <div className="flex min-h-dvh bg-frame text-foreground md:p-2">
      <aside
        inert={collapsed}
        className={cn(
          "sticky top-2 hidden h-[calc(100dvh-1rem)] shrink-0 overflow-hidden transition-[width,opacity] duration-200 ease-out md:block",
          collapsed ? "w-0 opacity-0" : "w-62 opacity-100"
        )}
      >
        <div className="h-full w-60 px-2 py-1">
          <SidebarBody {...body} />
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col bg-background md:rounded-xl md:border">
        <header className="sticky top-0 z-10 flex h-12 shrink-0 items-center gap-2 border-b bg-background/90 px-2 backdrop-blur md:static md:rounded-t-xl md:px-3">
          <Button
            variant="ghost"
            size="icon"
            aria-label={collapsed ? "Show sidebar" : "Hide sidebar"}
            aria-expanded={!collapsed}
            onClick={() => setCollapsed(!collapsed)}
            className="max-md:hidden"
          >
            {collapsed ? <PanelLeftDashedIcon /> : <PanelLeftIcon />}
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger render={<Button variant="ghost" size="icon" aria-label="Open menu" className="md:hidden" />}>
              <MenuIcon />
            </SheetTrigger>
            <SheetContent side="left" className="w-72 bg-frame p-3 pt-2">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <SidebarBody {...body} onNavigate={() => setOpen(false)} />
            </SheetContent>
          </Sheet>
          <nav aria-label="Breadcrumb" className="min-w-0 flex-1">
            <ol className="flex items-center gap-1 text-sm">
              {breadcrumbs.map((crumb, index) => {
                const last = index === breadcrumbs.length - 1
                return (
                  <li key={index} className="flex min-w-0 items-center gap-1">
                    {index > 0 && (
                      <span aria-hidden className="text-muted-foreground/60">
                        /
                      </span>
                    )}
                    {crumb.href && !last ? (
                      <AppLink
                        href={crumb.href}
                        className="truncate rounded-sm text-muted-foreground outline-none hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
                      >
                        {crumb.label}
                      </AppLink>
                    ) : (
                      <span aria-current={last ? "page" : undefined} className="truncate font-medium">
                        {crumb.label}
                      </span>
                    )}
                  </li>
                )
              })}
            </ol>
          </nav>
          {actions && <div className="flex shrink-0 items-center gap-1.5">{actions}</div>}
        </header>
        <main className="min-w-0 flex-1 px-4 py-5 md:px-8 md:py-8">
          <div className="mx-auto w-full max-w-5xl">{children}</div>
        </main>
      </div>
    </div>
  )
}

export { SidebarShell, type SidebarItem, type SidebarSection }
