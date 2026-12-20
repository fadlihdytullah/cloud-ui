"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { ArrowUpRightIcon, BracesIcon, MenuIcon, SearchIcon } from "lucide-react"

import { AppLink, useActivePath, useNavigate } from "@/lib/ui-router"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"

import { ThemeToggle } from "../theme-toggle"
import { NavIcon } from "./icons"
import { CloudLogo } from "./logo"
import type { NavGroup } from "./nav"

function Brand({ version }: { version: string }) {
  return (
    <AppLink
      href="/"
      className="flex min-w-0 items-center gap-2 rounded-md px-1.5 py-1 hover:bg-hover focus-visible:outline-2 focus-visible:outline-ring"
    >
      <CloudLogo size={20} className="shrink-0" />
      <span className="truncate text-sm font-semibold">Cloud UI</span>
      <span className="rounded-full bg-foreground/10 px-1.5 text-[10px] leading-4 font-medium text-muted-foreground tabular-nums">
        v{version}
      </span>
    </AppLink>
  )
}

function Sidebar({ nav, version, onNavigate }: { nav: NavGroup[]; version: string; onNavigate?: () => void }) {
  const path = useActivePath()
  const navigate = useNavigate()
  const [query, setQuery] = useState("")
  const search = useRef<HTMLInputElement>(null)
  const term = query.trim().toLowerCase()
  const groups = nav
    .map((group) => ({ ...group, items: group.items.filter((item) => `${item.title} ${item.description ?? ""}`.toLowerCase().includes(term)) }))
    .filter((group) => group.items.length)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const typing = event.target instanceof HTMLElement && event.target.closest("input, textarea, [contenteditable]")
      if (event.key !== "/" || typing || event.defaultPrevented) return
      event.preventDefault()
      search.current?.focus()
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [])

  return (
    <div className="flex h-full flex-col gap-3">
      <div data-slot="sidebar-head" className="flex h-9 items-center justify-between gap-2">
        <Brand version={version} />
        <ThemeToggle />
      </div>

      <div role="search" className="relative">
        <SearchIcon aria-hidden className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          ref={search}
          type="search"
          aria-label="Search the docs"
          placeholder="Search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Escape") setQuery("")
            const first = groups[0]?.items[0]
            if (event.key === "Enter" && term && first) {
              navigate(first.href)
              setQuery("")
              onNavigate?.()
            }
          }}
          className="peer h-8 rounded-lg border-transparent bg-foreground/5 pr-8 pl-8 focus-visible:bg-background [&::-webkit-search-cancel-button]:hidden"
        />
        <kbd
          aria-hidden
          className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 rounded-sm bg-foreground/10 px-1.5 font-sans text-[10px] leading-4 font-medium text-muted-foreground peer-focus-visible:hidden max-md:hidden"
        >
          /
        </kbd>
      </div>

      <nav aria-label="Documentation" className="-mx-2 flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-2 pb-4 [scrollbar-color:var(--pressed)_transparent] [scrollbar-width:none] hover:[scrollbar-width:thin]">
        {groups.map((group) => (
          <div key={group.label} className="flex flex-col gap-0.5">
            <p className="px-2 pb-1 text-xs font-medium text-muted-foreground">{group.label}</p>
            <ul className="flex flex-col gap-px">
              {group.items.map((item) => {
                const active = item.href === path
                return (
                  <li key={item.href}>
                    <AppLink
                      href={item.href}
                      onClick={onNavigate}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "group flex h-8 items-center gap-2.5 rounded-md px-2 text-sm text-muted-foreground transition-colors duration-150 hover:bg-hover hover:text-foreground hover:duration-0 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring max-md:pointer-coarse:h-10",
                        "aria-[current=page]:bg-pressed aria-[current=page]:font-medium aria-[current=page]:text-foreground"
                      )}
                    >
                      <NavIcon
                        name={item.icon}
                        className="size-4 shrink-0 transition-colors group-hover:text-foreground group-aria-[current=page]:text-foreground"
                      />
                      <span className="min-w-0 flex-1 truncate">{item.title}</span>
                    </AppLink>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
        {!groups.length && (
          <p className="px-2 py-6 text-center text-sm text-muted-foreground">
            Nothing matches “{query.trim()}”.
            <br />
            Try a component name.
          </p>
        )}
      </nav>

      <div className="-mx-2 border-t px-2 pt-2">
        <AppLink
          href="/r/registry.json"
          target="_blank"
          className="group flex h-8 items-center gap-2.5 rounded-md px-2 text-sm text-muted-foreground hover:bg-hover hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
        >
          <BracesIcon aria-hidden className="size-4" />
          <span className="flex-1">Registry JSON</span>
          <ArrowUpRightIcon aria-hidden className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
        </AppLink>
      </div>
    </div>
  )
}

export function DocsFrame({ nav, version, children }: { nav: NavGroup[]; version: string; children: ReactNode }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="flex min-h-dvh bg-frame md:gap-2 md:p-2">
      <aside className="sticky top-2 hidden h-[calc(100dvh-1rem)] w-60 shrink-0 px-2 py-1 md:block">
        <Sidebar nav={nav} version={version} />
      </aside>
      <div className="min-w-0 flex-1 bg-background md:rounded-xl md:border">
        <div className="sticky top-0 z-10 flex h-12 items-center gap-1 border-b bg-background/90 px-2 backdrop-blur md:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger render={<Button variant="ghost" size="icon" aria-label="Open the docs menu" />}>
              <MenuIcon />
            </SheetTrigger>
            <SheetContent side="left" className="w-72 bg-frame p-3 pt-2 [&_[data-slot=sidebar-head]]:pr-9">
              <SheetTitle className="sr-only">Docs menu</SheetTitle>
              <Sidebar nav={nav} version={version} onNavigate={() => setOpen(false)} />
            </SheetContent>
          </Sheet>
          <Brand version={version} />
        </div>
        {children}
      </div>
    </div>
  )
}
