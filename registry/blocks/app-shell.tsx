"use client"

import { Suspense, useEffect, useState, type ReactNode } from "react"
import { Autocomplete } from "@base-ui/react/autocomplete"
import { ChevronsUpDownIcon, MenuIcon, SearchIcon } from "lucide-react"

import { AppLink, useActivePath } from "@/lib/ui-router"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLinkItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

type NavItem = { label: string; href: string }
type NavSection = { label?: string; items: NavItem[] }
type Crumb = NavItem & { options?: NavItem[] }

type AppShellProps = {
  brand?: ReactNode
  breadcrumbs?: Crumb[]
  tabs?: NavItem[]
  subNav?: NavSection[]
  searchItems?: NavItem[]
  actions?: ReactNode
  children: ReactNode
}

const pathOf = (href: string) => href.split(/[?#]/)[0].replace(/(.)\/$/, "$1")

function activeHref(items: NavItem[], path: string) {
  return items
    .filter(({ href }) => path === pathOf(href) || (pathOf(href) !== "/" && path.startsWith(`${pathOf(href)}/`)))
    .sort((a, b) => pathOf(b.href).length - pathOf(a.href).length)[0]?.href
}

const current = (item: NavItem, active: string | undefined, path: string) =>
  item.href !== active ? undefined : pathOf(item.href) === path ? "page" : "true"

type PathRender = (path: string) => ReactNode

function PathReader({ render }: { render: PathRender }) {
  return render(useActivePath())
}

const withActivePath = (render: PathRender) => (
  <Suspense fallback={render("")}>
    <PathReader render={render} />
  </Suspense>
)

function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="min-w-0 flex-1">
      <ol className="flex items-center gap-1 text-sm">
        {items.map((crumb, index) => (
          <li key={index} className="flex min-w-0 items-center gap-0.5">
            {index > 0 && (
              <span aria-hidden className="px-1 text-muted-foreground">
                /
              </span>
            )}
            <AppLink
              href={crumb.href}
              className="truncate rounded-sm px-1 py-0.5 font-medium outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring"
            >
              {crumb.label}
            </AppLink>
            {crumb.options && (
              <DropdownMenu>
                <DropdownMenuTrigger render={<Button variant="ghost" size="icon-sm" aria-label={`Switch from ${crumb.label}`} />}>
                  <ChevronsUpDownIcon />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  {crumb.options.map((option) => (
                    <DropdownMenuLinkItem
                      key={option.href}
                      aria-current={option.label === crumb.label ? "true" : undefined}
                      className="aria-[current]:font-semibold"
                      render={<AppLink href={option.href} />}
                    >
                      {option.label}
                    </DropdownMenuLinkItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

function Search({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false)
  const [mac, setMac] = useState(false)

  useEffect(() => {
    const isMac = /Mac|iPhone|iPad/.test(navigator.userAgent)
    setMac(isMac)
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.key?.toLowerCase() !== "k" || !(isMac ? event.metaKey : event.ctrlKey)) return
      event.preventDefault()
      setOpen((value) => !value)
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [])

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="outline" size="sm" aria-label="Search" />}>
        <SearchIcon />
        <span className="hidden text-muted-foreground sm:inline">Search</span>
        <kbd className="hidden rounded-sm border px-1 font-sans text-xs text-muted-foreground sm:inline">
          {mac ? "⌘K" : "Ctrl K"}
        </kbd>
      </DialogTrigger>
      <DialogContent showCloseButton={false} className="top-[12dvh] translate-y-0 gap-0 p-0">
        <DialogTitle className="sr-only">Search</DialogTitle>
        <Autocomplete.Root
          open
          inline
          items={items}
          itemToStringValue={(item: NavItem) => item.label}
          autoHighlight="always"
          keepHighlight
        >
          <Autocomplete.Input
            aria-label="Search"
            placeholder="Search pages"
            className="h-11 w-full border-b bg-transparent px-4 text-base outline-none placeholder:text-muted-foreground md:text-sm"
          />
          <Autocomplete.Empty>
            <p className="px-4 py-6 text-sm text-muted-foreground">No page matches. Try another word.</p>
          </Autocomplete.Empty>
          <Autocomplete.List className="max-h-72 overflow-y-auto p-1 empty:p-0">
            {(item: NavItem) => (
              <Autocomplete.Item
                key={item.href}
                value={item}
                render={<AppLink href={item.href} />}
                onClick={() => setOpen(false)}
                className="flex rounded-sm px-3 py-2 text-sm outline-none data-highlighted:bg-primary data-highlighted:text-primary-foreground"
              >
                {item.label}
              </Autocomplete.Item>
            )}
          </Autocomplete.List>
        </Autocomplete.Root>
      </DialogContent>
    </Dialog>
  )
}

function SubNavList({
  sections,
  active,
  path,
  onNavigate,
}: {
  sections: NavSection[]
  active: string | undefined
  path: string
  onNavigate?: () => void
}) {
  return (
    <div className="flex flex-col gap-4">
      {sections.map((section, index) => (
        <div key={section.label ?? index}>
          {section.label && <p className="px-2 pb-1 text-xs font-medium text-muted-foreground">{section.label}</p>}
          <ul className="flex flex-col">
            {section.items.map((item) => (
              <li key={item.href}>
                <AppLink
                  href={item.href}
                  aria-current={current(item, active, path)}
                  onClick={onNavigate}
                  className="block rounded-md px-2 py-1.5 text-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring aria-[current]:bg-accent aria-[current]:font-medium aria-[current]:text-foreground"
                >
                  {item.label}
                </AppLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

function AppShell({ brand, breadcrumbs = [], tabs = [], subNav = [], searchItems, actions, children }: AppShellProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const subItems = subNav.flatMap((section) => section.items)

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <header className={cn("bg-card", tabs.length ? "shadow-[inset_0_-1px_0_var(--border)]" : "border-b")}>
        <div className="flex h-14 items-center gap-2 px-4 md:px-6">
          {brand}
          <Breadcrumbs items={breadcrumbs} />
          {searchItems && <Search items={searchItems} />}
          {actions}
        </div>
        {tabs.length > 0 &&
          withActivePath((path) => {
            const active = activeHref(tabs, path)
            return (
              <nav aria-label="Sections" className="overflow-x-auto px-2 md:px-4">
                <ul className="flex w-max">
                  {tabs.map((tab) => (
                    <li key={tab.href}>
                      <AppLink
                        href={tab.href}
                        aria-current={current(tab, active, path)}
                        className="block rounded-t-sm border-b-2 border-transparent px-3 py-2 text-sm whitespace-nowrap text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset aria-[current]:border-primary aria-[current]:font-medium aria-[current]:text-foreground"
                      >
                        {tab.label}
                      </AppLink>
                    </li>
                  ))}
                </ul>
              </nav>
            )
          })}
      </header>
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-6 md:flex-row md:gap-8 md:px-6">
        {subItems.length > 0 &&
          withActivePath((path) => {
            const active = activeHref(subItems, path)
            const menuLabel = subItems.find((item) => item.href === active)?.label ?? "Menu"
            return (
              <>
                <Dialog open={menuOpen} onOpenChange={setMenuOpen}>
                  <DialogTrigger
                    render={<Button variant="outline" size="sm" className="self-start md:hidden" />}
                    aria-label={`Section menu: ${menuLabel}`}
                  >
                    <MenuIcon />
                    {menuLabel}
                  </DialogTrigger>
                  <DialogContent className="top-0 left-0 h-dvh max-h-dvh w-72 max-w-[85%] translate-x-0 translate-y-0 content-start rounded-none border-y-0 border-l-0">
                    <DialogTitle>Menu</DialogTitle>
                    <nav aria-label="Section">
                      <SubNavList sections={subNav} active={active} path={path} onNavigate={() => setMenuOpen(false)} />
                    </nav>
                  </DialogContent>
                </Dialog>
                <nav aria-label="Section" className="hidden w-52 shrink-0 md:block">
                  <SubNavList sections={subNav} active={active} path={path} />
                </nav>
              </>
            )
          })}
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  )
}

export { AppShell, type Crumb, type NavItem, type NavSection }
