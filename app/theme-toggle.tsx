"use client"

import { MoonIcon, SunIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

export function ThemeToggle() {
  return (
    <Button
      variant="outline"
      size="icon"
      aria-label="Toggle dark theme"
      onClick={() => {
        const dark = document.documentElement.classList.toggle("dark")
        localStorage.setItem("theme", dark ? "dark" : "light")
      }}
    >
      <MoonIcon className="dark:hidden" />
      <SunIcon className="hidden dark:block" />
    </Button>
  )
}
