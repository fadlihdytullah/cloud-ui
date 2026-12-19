import { ChevronRightIcon } from "lucide-react"

import { AppLink } from "@/lib/ui-router"
import { cn } from "@/lib/utils"

type BreadcrumbItem = { label: string; href?: string }

/** Where the page sits. The last item is the current page; give the others an href. */
function Breadcrumb({ items, className }: { items: BreadcrumbItem[]; className?: string }) {
  return (
    <nav data-slot="breadcrumb" aria-label="Breadcrumb" className={cn("min-w-0", className)}>
      <ol className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        {items.map((item, index) => {
          const last = index === items.length - 1
          return (
            <li key={index} className="flex min-w-0 items-center gap-1">
              {last || !item.href ? (
                <span aria-current={last ? "page" : undefined} className={cn("truncate", last && "font-medium text-foreground")}>
                  {item.label}
                </span>
              ) : (
                <AppLink
                  href={item.href}
                  className="truncate rounded-sm transition-colors duration-150 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {item.label}
                </AppLink>
              )}
              {!last && <ChevronRightIcon aria-hidden className="size-3.5 shrink-0 text-muted-foreground/60" />}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export { Breadcrumb, type BreadcrumbItem }
