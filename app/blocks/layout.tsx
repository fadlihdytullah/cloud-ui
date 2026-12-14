import type { ReactNode } from "react"
import { ArrowLeftIcon } from "lucide-react"

import { AppLink } from "@/lib/ui-router"

import { ThemeToggle } from "../theme-toggle"

export default function BlocksLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="flex h-10 items-center justify-between gap-4 border-b bg-frame px-3 text-xs in-data-embed:hidden">
        <AppLink
          href="/"
          className="flex items-center gap-1.5 rounded-md px-1.5 py-1 text-muted-foreground outline-none hover:bg-hover hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
        >
          <ArrowLeftIcon className="size-3.5" />
          Cloud UI catalogue
        </AppLink>
        <ThemeToggle />
      </div>
      {children}
    </>
  )
}
