import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"

import { AppLink } from "@/lib/ui-router"
import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

/** Page numbers around the current page, 1 and the last page always shown; `null` is a gap ("…"). */
function pageRange(page: number, pageCount: number, siblings = 1): (number | null)[] {
  pageCount = Math.max(1, pageCount)
  const keep = new Set([1, pageCount])
  for (let n = page - siblings; n <= page + siblings; n++) if (n > 0 && n <= pageCount) keep.add(n)
  const pages = [...keep].sort((a, b) => a - b)
  return pages.flatMap((n, i) => {
    const gap = i > 0 ? n - pages[i - 1] : 1
    return gap > 2 ? [null, n] : gap === 2 ? [n - 1, n] : [n]
  })
}

type PaginationProps = {
  page: number
  pageCount: number
  /** Address of a page, so links work without JavaScript and stay in the URL. */
  href: (page: number) => string
  /** Only Previous and Next, no numbers. */
  compact?: boolean
  preserveScroll?: boolean
  className?: string
}

function Pagination({ page: rawPage, pageCount: rawCount, href, compact, preserveScroll, className }: PaginationProps) {
  const pageCount = Math.max(1, rawCount)
  const page = Math.min(Math.max(1, rawPage), pageCount)
  const step = (text: "Previous" | "Next", to: number, enabled: boolean) => {
    const content =
      text === "Previous" ? (
        <>
          <ChevronLeftIcon aria-hidden />
          {text}
        </>
      ) : (
        <>
          {text}
          <ChevronRightIcon aria-hidden />
        </>
      )
    return enabled ? (
      <AppLink key={text} href={href(to)} preserveScroll={preserveScroll} className={buttonVariants({ variant: "outline" })}>
        {content}
      </AppLink>
    ) : (
      <span
        key={text}
        aria-disabled="true"
        className={buttonVariants({ variant: "outline", className: "pointer-events-none opacity-50" })}
      >
        {content}
      </span>
    )
  }

  return (
    <nav data-slot="pagination" aria-label="Pagination" className={cn("flex items-center gap-1.5", className)}>
      {step("Previous", page - 1, page > 1)}
      {!compact &&
        pageRange(page, pageCount).map((n, i) =>
          n === null ? (
            <span key={`gap-${i}`} aria-hidden className="px-1 text-muted-foreground max-sm:hidden">
              …
            </span>
          ) : (
            <AppLink
              key={n}
              href={href(n)}
              preserveScroll={preserveScroll}
              aria-current={n === page ? "page" : undefined}
              aria-label={`Page ${n}`}
              className={buttonVariants({ variant: n === page ? "default" : "ghost", size: "icon", className: "tabular-nums max-sm:hidden" })}
            >
              {n}
            </AppLink>
          )
        )}
      {!compact && (
        <span className="px-1.5 text-sm text-muted-foreground tabular-nums sm:hidden">
          Page {page} of {pageCount}
        </span>
      )}
      {step("Next", page + 1, page < pageCount)}
    </nav>
  )
}

export { Pagination, pageRange }
