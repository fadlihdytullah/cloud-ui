import { ChevronRightIcon, MoreHorizontalIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLinkItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { AppLink } from "@/lib/ui-router"
import { cn } from "@/lib/utils"

type BreadcrumbItem = { label: string; href?: string }

function BreadcrumbSeparator() {
  return <ChevronRightIcon aria-hidden className="size-3.5 shrink-0 text-muted-foreground/60" />
}

/**
 * Where the page sits, on one line. The last item is the current page; give the others an href.
 * With `maxItems`, a longer path keeps the first and the last `maxItems - 1` items and folds the middle into a menu.
 */
function Breadcrumb({ items, maxItems, className }: { items: BreadcrumbItem[]; maxItems?: number; className?: string }) {
  const tail = Math.max(maxItems ?? items.length, 2) - 1
  const hidden = items.length > tail + 1 ? items.slice(1, -tail) : []
  const shown = hidden.length ? [items[0], ...items.slice(-tail)] : items

  return (
    <nav data-slot="breadcrumb" aria-label="Breadcrumb" className={cn("min-w-0", className)}>
      <ol className="flex min-w-0 items-center gap-1 text-sm text-muted-foreground">
        {shown.map((item, index) => {
          const last = index === shown.length - 1
          return [
            <li key={index} className={cn("flex min-w-0 items-center gap-1", !last && "max-w-max grow basis-12")}>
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
              {!last && <BreadcrumbSeparator />}
            </li>,
            index === 0 && hidden.length > 0 && (
              <li key="hidden" className="flex shrink-0 items-center gap-1">
                <DropdownMenu>
                  <DropdownMenuTrigger render={<Button variant="ghost" size="icon-sm" aria-label="Show hidden pages" />}>
                    <MoreHorizontalIcon />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    {hidden.map((page, i) =>
                      page.href ? (
                        <DropdownMenuLinkItem key={i} render={<AppLink href={page.href} />}>
                          {page.label}
                        </DropdownMenuLinkItem>
                      ) : (
                        <DropdownMenuItem key={i} disabled>
                          {page.label}
                        </DropdownMenuItem>
                      )
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
                <BreadcrumbSeparator />
              </li>
            ),
          ]
        })}
      </ol>
    </nav>
  )
}

export { Breadcrumb, BreadcrumbSeparator, type BreadcrumbItem }
