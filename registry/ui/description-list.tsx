import type { ComponentProps, ReactNode } from "react"

import { cn } from "@/lib/utils"

function DescriptionList({ className, ...props }: ComponentProps<"dl">) {
  return (
    <dl
      data-slot="description-list"
      className={cn("flex flex-col divide-y overflow-hidden rounded-lg border bg-card text-sm *:mx-4", className)}
      {...props}
    />
  )
}

function DescriptionItem({ label, className, children, ...props }: ComponentProps<"div"> & { label: ReactNode }) {
  return (
    <div
      data-slot="description-item"
      className={cn("grid gap-x-6 gap-y-0.5 py-2.5 sm:grid-cols-[minmax(7rem,12rem)_1fr] sm:items-baseline", className)}
      {...props}
    >
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="min-w-0 break-words tabular-nums">{children}</dd>
    </div>
  )
}

export { DescriptionItem, DescriptionList }
