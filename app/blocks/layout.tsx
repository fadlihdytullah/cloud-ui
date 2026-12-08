import type { ReactNode } from "react"

import { AppLink } from "@/lib/ui-router"

import { ThemeToggle } from "../theme-toggle"

export default function BlocksLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="flex items-center justify-between gap-4 border-b bg-muted px-4 py-1.5 text-sm md:px-6">
        <AppLink href="/" className="text-muted-foreground underline-offset-4 hover:underline">
          Cloud UI: all components and blocks
        </AppLink>
        <ThemeToggle />
      </div>
      {children}
    </>
  )
}
