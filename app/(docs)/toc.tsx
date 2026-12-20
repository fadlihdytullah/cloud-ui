"use client"

import { useEffect, useRef, useState } from "react"

import { ArrowUpIcon, TextAlignStartIcon } from "lucide-react"

import { AppLink } from "@/lib/ui-router"
import { Button } from "@/components/ui/button"

export function Toc({ items }: { items: { id: string; title: string }[] }) {
  const [active, setActive] = useState<string | undefined>(items[0]?.id)
  const picked = useRef<string>(undefined)

  useEffect(() => {
    const update = () => {
      if (picked.current) return setActive(picked.current)
      const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      const passed = items.filter((item) => (document.getElementById(item.id)?.getBoundingClientRect().top ?? Infinity) < 120)
      setActive(bottom ? items.at(-1)?.id : (passed.at(-1) ?? items[0])?.id)
    }
    const release = () => (picked.current = undefined)
    update()
    window.addEventListener("scroll", update, { passive: true })
    for (const name of ["wheel", "touchstart", "keydown"]) window.addEventListener(name, release, { passive: true })
    return () => {
      window.removeEventListener("scroll", update)
      for (const name of ["wheel", "touchstart", "keydown"]) window.removeEventListener(name, release)
    }
  }, [items])

  const list = useRef<HTMLUListElement>(null)
  const [marker, setMarker] = useState<{ top: number; height: number }>()
  useEffect(() => {
    const link = list.current?.querySelector<HTMLElement>("[aria-current]")
    if (link) setMarker({ top: link.offsetTop, height: link.offsetHeight })
  }, [active])

  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 400)
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [])

  return (
    <nav aria-label="On this page" className="sticky top-14 flex flex-col gap-3">
      <p className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
        <TextAlignStartIcon aria-hidden className="size-3.5" />
        On this page
      </p>
      <ul ref={list} className="relative flex flex-col border-l">
        {marker && (
          <span
            aria-hidden
            className="absolute -left-px w-px bg-foreground transition-transform duration-200 ease-out motion-reduce:transition-none"
            style={{ height: marker.height, transform: `translateY(${marker.top}px)` }}
          />
        )}
        {items.map((item) => (
          <li key={item.id}>
            <AppLink
              href={`#${item.id}`}
              aria-current={active === item.id ? "location" : undefined}
              onClick={() => {
                picked.current = item.id
                setActive(item.id)
                // Hold the picked item while the jump scrolls, then let the scroll position lead again.
                window.addEventListener("scrollend", () => (picked.current = undefined), { once: true })
              }}
              className="block py-1 pl-3 text-xs text-muted-foreground outline-none transition-colors duration-150 hover:text-foreground hover:duration-0 focus-visible:text-foreground focus-visible:underline aria-[current=location]:font-medium aria-[current=location]:text-foreground"
            >
              {item.title}
            </AppLink>
          </li>
        ))}
      </ul>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => {
          picked.current = undefined
          window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })
        }}
        className="-ml-2 w-fit text-xs font-normal text-muted-foreground transition-[opacity,color] data-[hidden]:pointer-events-none data-[hidden]:opacity-0"
        data-hidden={scrolled ? undefined : ""}
        tabIndex={scrolled ? undefined : -1}
      >
        <ArrowUpIcon aria-hidden />
        Back to top
      </Button>
    </nav>
  )
}
