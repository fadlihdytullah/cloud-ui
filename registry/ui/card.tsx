import type { ComponentProps } from "react"

import { cn } from "@/lib/utils"

// framed: the header sits on the outer frame, CardContent becomes an inset panel of rows.
const framed = [
  "gap-0 rounded-xl p-1",
  "*:data-[slot=card-header]:grid-rows-[1fr_auto] *:data-[slot=card-header]:items-center *:data-[slot=card-header]:px-4 *:data-[slot=card-header]:py-3 *:data-[slot=card-header]:*:data-[slot=card-action]:self-center",
  "*:data-[slot=card-content]:divide-y *:data-[slot=card-content]:overflow-hidden *:data-[slot=card-content]:rounded-lg *:data-[slot=card-content]:border *:data-[slot=card-content]:bg-inset *:data-[slot=card-content]:px-0 *:data-[slot=card-content]:shadow-xs",
  "*:data-[slot=card-footer]:m-0 *:data-[slot=card-footer]:border-0 *:data-[slot=card-footer]:px-2",
].join(" ")

function Card({ variant = "default", className, ...props }: ComponentProps<"div"> & { variant?: "default" | "framed" }) {
  return (
    <div
      data-slot="card"
      data-variant={variant}
      className={cn(
        "flex flex-col gap-3 overflow-hidden rounded-lg border bg-card py-4 text-card-foreground",
        variant === "framed" && framed,
        className
      )}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn("grid auto-rows-min gap-0.5 px-4 has-data-[slot=card-action]:grid-cols-[1fr_auto]", className)}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: ComponentProps<"h3">) {
  return <h3 data-slot="card-title" className={cn("text-sm font-semibold", className)} {...props} />
}

function CardDescription({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="card-description" className={cn("text-xs text-muted-foreground", className)} {...props} />
}

function CardAction({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn("col-start-2 row-span-2 row-start-1 self-start justify-self-end", className)}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="card-content" className={cn("px-4 text-sm", className)} {...props} />
}

function CardFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn("-mb-4 flex items-center justify-end gap-2 border-t px-3 py-2.5", className)}
      {...props}
    />
  )
}

export { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle }
