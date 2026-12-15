"use client"

import { MoonIcon, SunIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

// Icons swap in place: the leaving one shrinks and blurs out, the arriving one settles in.
const icon = "theme-icon absolute transition-[opacity,scale,filter] duration-200 ease-out"

export function ThemeToggle() {
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Toggle dark theme"
      className="relative"
      onClick={() => {
        const root = document.documentElement
        const flip = () => {
          // Flip every colour at once: without this, elements with colour transitions fade at their own pace.
          root.classList.add("theme-switching")
          const dark = root.classList.toggle("dark")
          localStorage.setItem("theme", dark ? "dark" : "light")
          requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("theme-switching")))
        }
        // Crossfade the whole page as one picture; browsers without view transitions flip instantly.
        if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) flip()
        else document.startViewTransition(flip)
      }}
    >
      <MoonIcon className={`${icon} dark:scale-50 dark:opacity-0 dark:blur-[2px]`} />
      <SunIcon className={`${icon} scale-50 opacity-0 blur-[2px] dark:scale-100 dark:opacity-100 dark:blur-none`} />
    </Button>
  )
}
