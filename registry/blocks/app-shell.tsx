"use client"

import { Suspense, useEffect, useState, type ReactNode } from "react"
import { ChevronsUpDownIcon, MenuIcon, SearchIcon } from "lucide-react"

import { AppLink, useActivePath } from "@/lib/ui-router"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  CommandContent,
  CommandDialog,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
  CommandTrigger,
} from "@/components/ui/command"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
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
  /** "wide" for pages with many table columns. Forms and settings stay narrow. */
  width?: "default" | "wide"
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

const focusRing = " focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
const pill = cn(
  "flex items-center rounded-md text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors duration-150 ease-out hover:bg-hover hover:text-foreground hover:duration-0 aria-[current]:bg-pressed aria-[current]:text-foreground",
  focusRing
)

function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="min-w-0 flex-1">
      <ol className="flex items-center gap-0.5 text-sm">
        {items.map((crumb, index) => (
          <li key={index} className="flex min-w-0 items-center gap-0.5">
            {index > 0 && (
              <span aria-hidden className="px-1 text-muted-foreground/60">
                /
              </span>
            )}
            <AppLink
              href={crumb.href}
              className={cn(
                "flex h-7 min-w-0 items-center gap-2 rounded-md px-1.5 font-medium transition-colors duration-150 hover:bg-hover hover:duration-0",
                focusRing
              )}
            >
              {crumb.options && (
                <span
                  aria-hidden
                  className="grid size-5 shrink-0 place-items-center rounded-sm bg-foreground/10 text-[10px] font-bold uppercase"
                >
                  {crumb.label.charAt(0)}
                </span>
              )}
              <span className="truncate">{crumb.label}</span>
            </AppLink>
            {crumb.options && (
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={<Button variant="ghost" size="icon-sm" aria-label={`Switch from ${crumb.label}`} />}
                >
                  <ChevronsUpDownIcon className="size-3.5" />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  {crumb.options.map((option) => (
                    <DropdownMenuLinkItem
                      key={option.href}
                      aria-current={option.label === crumb.label ? "true" : undefined}
                      className="aria-[current]:font-medium aria-[current]:after:ml-auto aria-[current]:after:size-1.5 aria-[current]:after:rounded-full aria-[current]:after:bg-primary"
                      render={<AppLink href={option.href} />}
                    >
                      <span
                        aria-hidden
                        className="grid size-5 shrink-0 place-items-center rounded-sm bg-foreground/10 text-[10px] font-bold text-foreground uppercase"
                      >
                        {option.label.charAt(0)}
                      </span>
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
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandTrigger
        render={
          <Button
            variant="ghost"
            aria-keyshortcuts={mac ? "Meta+K" : "Control+K"}
            className="size-8 rounded-lg bg-tonal px-0 hover:bg-tonal-hover md:w-60 md:justify-start md:gap-2 md:px-2.5 max-md:pointer-coarse:size-9"
          />
        }
      >
        <SearchIcon />
        <span className="sr-only flex-1 text-left font-normal md:not-sr-only">Search</span>
        <kbd className="hidden rounded-sm bg-foreground/10 px-1.5 font-sans text-[10px] leading-4 font-medium md:inline">
          {mac ? "⌘K" : "Ctrl K"}
        </kbd>
      </CommandTrigger>
      <CommandContent title="Search" items={items} itemToStringValue={(item: NavItem) => item.label}>
        <CommandInput aria-label="Search" placeholder="Search pages" />
        <CommandEmpty>No page matches. Try another word.</CommandEmpty>
        <CommandList className="max-h-80">
          {(item: NavItem) => (
            <CommandItem key={item.href} value={item} render={<AppLink href={item.href} />}>
              {item.label}
            </CommandItem>
          )}
        </CommandList>
      </CommandContent>
    </CommandDialog>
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
    <div className="flex flex-col gap-5">
      {sections.map((section, index) => (
        <div key={section.label ?? index} className="flex flex-col gap-0.5">
          {section.label && <p className="px-2 pb-1 text-xs font-medium text-muted-foreground">{section.label}</p>}
          <ul className="flex flex-col gap-0.5">
            {section.items.map((item) => (
              <li key={item.href}>
                <AppLink
                  href={item.href}
                  aria-current={current(item, active, path)}
                  onClick={onNavigate}
                  className={cn(pill, "h-8 px-2 max-md:pointer-coarse:h-10")}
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

function AppShell({ brand, breadcrumbs = [], tabs = [], subNav = [], searchItems, actions, width, children }: AppShellProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const subItems = subNav.flatMap((section) => section.items)

  return (
    <div className="flex min-h-dvh flex-col bg-frame text-foreground md:px-2 md:pb-2">
      <header className="flex flex-col">
        <div className="flex h-12 items-center gap-2 px-3 md:px-1.5">
          {brand}
          <Breadcrumbs items={breadcrumbs} />
          {searchItems && <Search items={searchItems} />}
          {actions}
        </div>
        {tabs.length > 0 &&
          withActivePath((path) => {
            const active = activeHref(tabs, path)
            return (
              <nav aria-label="Sections" className="overflow-x-auto px-2 pb-2 md:px-0.5">
                <ul className="flex w-max gap-0.5">
                  {tabs.map((tab) => (
                    <li key={tab.href}>
                      <AppLink
                        href={tab.href}
                        aria-current={current(tab, active, path)}
                        className={cn(pill, "h-7 px-2.5 max-md:pointer-coarse:h-9")}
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
      <div className="flex flex-1 flex-col bg-background md:flex-row md:rounded-xl md:border">
        {subItems.length > 0 &&
          withActivePath((path) => {
            const active = activeHref(subItems, path)
            const menuLabel = subItems.find((item) => item.href === active)?.label ?? "Menu"
            return (
              <>
                <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
                  <SheetTrigger
                    render={<Button variant="outline" className="mx-4 mt-4 self-start md:hidden" />}
                    aria-label={`Section menu: ${menuLabel}`}
                  >
                    <MenuIcon />
                    {menuLabel}
                  </SheetTrigger>
                  <SheetContent side="left" className="w-72 max-w-[85%] p-3">
                    <SheetTitle className="px-2 pt-1">Menu</SheetTitle>
                    <nav aria-label="Section">
                      <SubNavList sections={subNav} active={active} path={path} onNavigate={() => setMenuOpen(false)} />
                    </nav>
                  </SheetContent>
                </Sheet>
                <nav aria-label="Section" className="hidden w-56 shrink-0 px-3 py-8 md:block">
                  <SubNavList sections={subNav} active={active} path={path} />
                </nav>
              </>
            )
          })}
        <main className="min-w-0 flex-1 px-4 py-5 md:px-8 md:py-8">
          <div className={cn("mx-auto w-full", width === "wide" ? "max-w-7xl" : "max-w-5xl")}>{children}</div>
        </main>
      </div>
    </div>
  )
}

export { AppShell, type Crumb, type NavItem, type NavSection }
