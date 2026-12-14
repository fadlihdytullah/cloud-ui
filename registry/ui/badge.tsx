import type { ComponentProps } from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const status = "bg-secondary text-foreground before:size-1.5 before:shrink-0 before:rounded-full"

const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap tabular-nums [&_svg]:size-3",
  {
    variants: {
      variant: {
        default: "bg-foreground/10 text-foreground",
        secondary: "bg-secondary text-muted-foreground",
        outline: "border-border text-muted-foreground",
        success: cn(status, "before:bg-success"),
        warning: cn(status, "before:bg-warning"),
        destructive: cn(status, "before:bg-destructive"),
      },
    },
    defaultVariants: { variant: "default" },
  }
)

function Badge({ className, variant, ...props }: ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return <span data-slot="badge" className={cn(badgeVariants({ variant, className }))} {...props} />
}

export { Badge, badgeVariants }
