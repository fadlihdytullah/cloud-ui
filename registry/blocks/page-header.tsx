import type { ComponentProps } from "react"

import { cn } from "@/lib/utils"

// Compose: <PageHeader><PageHeaderHeading><Breadcrumb/><PageHeaderTitle/><PageHeaderDescription/></PageHeaderHeading><PageHeaderActions/></PageHeader>
function PageHeader({ sticky, className, ...props }: ComponentProps<"header"> & { sticky?: boolean }) {
  return (
    <header
      data-slot="page-header"
      className={cn(
        // With a breadcrumb, actions drop by its height (20px + 4px gap) so they line up with the title.
        "flex flex-wrap items-start justify-between gap-x-4 gap-y-3 pb-6 sm:has-[[data-slot=breadcrumb]]:[&>[data-slot=page-header-actions]]:mt-6",
        // Sticky keeps the 24px to the content (12px padding + 12px margin). A shell with its own sticky bar sets --page-header-top.
        sticky && "sticky top-[var(--page-header-top,0px)] z-5 mb-3 border-b bg-background/90 py-3 backdrop-blur",
        className
      )}
      {...props}
    />
  )
}

function PageHeaderHeading({ className, ...props }: ComponentProps<"div">) {
  // Phones put the actions on their own row under the heading.
  return <div data-slot="page-header-heading" className={cn("flex min-w-0 flex-col gap-1 max-sm:basis-full", className)} {...props} />
}

function PageHeaderTitle({ className, ...props }: ComponentProps<"h1">) {
  return <h1 data-slot="page-header-title" className={cn("text-xl font-semibold tracking-tight", className)} {...props} />
}

function PageHeaderDescription({ className, ...props }: ComponentProps<"p">) {
  return <p data-slot="page-header-description" className={cn("text-sm text-pretty text-muted-foreground", className)} {...props} />
}

function PageHeaderActions({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="page-header-actions" className={cn("flex flex-wrap items-center gap-2", className)} {...props} />
}

export { PageHeader, PageHeaderActions, PageHeaderDescription, PageHeaderHeading, PageHeaderTitle }
