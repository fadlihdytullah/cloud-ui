import type { ComponentProps } from "react"

import { cn } from "@/lib/utils"

function Item({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="item"
      className={cn("flex min-h-11 flex-wrap items-center gap-x-3 gap-y-2 px-4 py-3 text-sm", className)}
      {...props}
    />
  )
}

function ItemContent({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="item-content" className={cn("flex min-w-0 flex-1 basis-48 flex-col gap-0.5", className)} {...props} />
}

function ItemTitle({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="item-title" className={cn("truncate font-medium", className)} {...props} />
}

function ItemDescription({ className, ...props }: ComponentProps<"p">) {
  return <p data-slot="item-description" className={cn("text-xs text-muted-foreground", className)} {...props} />
}

function ItemActions({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="item-actions"
      className={cn("ml-auto flex min-w-0 items-center justify-end gap-2 text-right tabular-nums", className)}
      {...props}
    />
  )
}

export { Item, ItemActions, ItemContent, ItemDescription, ItemTitle }
