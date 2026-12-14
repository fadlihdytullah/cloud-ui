import type { ComponentProps } from "react"

import { cn } from "@/lib/utils"

// framed: the header sits on the outer frame, the rows on an inset panel drawn behind them (as Card variant="framed").
const framed = [
  "relative rounded-xl border bg-card px-1 pb-1",
  "before:pointer-events-none before:absolute before:inset-x-1 before:top-10 before:bottom-1 before:rounded-lg before:border before:border-border before:bg-inset before:shadow-xs",
  "[&_th]:h-10 [&_thead_tr]:border-0 [&_thead_tr]:hover:bg-transparent",
].join(" ")

function Table({ className, variant = "default", ...props }: ComponentProps<"table"> & { variant?: "default" | "framed" }) {
  const table = (
    <div data-slot="table-container" className={cn("relative w-full overflow-x-auto", variant === "framed" && "rounded-b-lg")}>
      <table data-slot="table" className={cn("w-full caption-bottom text-sm tabular-nums", className)} {...props} />
    </div>
  )
  if (variant === "default") return table
  return (
    <div data-slot="table-frame" data-variant={variant} className={framed}>
      {table}
    </div>
  )
}

function TableHeader({ className, ...props }: ComponentProps<"thead">) {
  return <thead data-slot="table-header" className={cn("[&_tr]:border-b", className)} {...props} />
}

function TableBody({ className, ...props }: ComponentProps<"tbody">) {
  return <tbody data-slot="table-body" className={cn("[&_tr:last-child]:border-0", className)} {...props} />
}

function TableFooter({ className, ...props }: ComponentProps<"tfoot">) {
  return <tfoot data-slot="table-footer" className={cn("border-t font-medium", className)} {...props} />
}

function TableRow({ className, ...props }: ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn("border-b transition-colors duration-150 hover:bg-hover hover:duration-0 aria-selected:bg-pressed data-selected:bg-pressed", className)}
      {...props}
    />
  )
}

function TableHead({ className, ...props }: ComponentProps<"th">) {
  return (
    <th
      data-slot="table-head"
      className={cn("h-8 px-3 text-left align-middle text-xs font-medium whitespace-nowrap text-muted-foreground first:pl-4 last:pr-4", className)}
      {...props}
    />
  )
}

function TableCell({ className, ...props }: ComponentProps<"td">) {
  return <td data-slot="table-cell" className={cn("h-11 px-3 py-2 align-middle whitespace-nowrap first:pl-4 last:pr-4", className)} {...props} />
}

function TableCaption({ className, ...props }: ComponentProps<"caption">) {
  return <caption data-slot="table-caption" className={cn("mt-3 text-xs text-muted-foreground", className)} {...props} />
}

export { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow }
