import { useId, type ReactNode } from "react"
import { Separator as SeparatorPrimitive } from "@base-ui/react/separator"

import { cn } from "@/lib/utils"

type SeparatorProps = Omit<SeparatorPrimitive.Props, "orientation" | "children"> &
  ({ orientation?: "horizontal"; children?: ReactNode } | { orientation: "vertical"; children?: never })

/** A hairline. Children make it a labelled horizontal divider: hairline, caption, hairline. */
function Separator({ className, orientation = "horizontal", children, ...props }: SeparatorProps) {
  const labelId = useId()

  if (children) {
    return (
      <SeparatorPrimitive
        data-slot="separator"
        orientation="horizontal"
        aria-labelledby={labelId}
        className={cn(
          "flex w-full items-center gap-3 text-xs text-muted-foreground before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border",
          className
        )}
        {...props}
      >
        <span id={labelId}>{children}</span>
      </SeparatorPrimitive>
    )
  }

  return (
    <SeparatorPrimitive
      data-slot="separator"
      orientation={orientation}
      className={cn("shrink-0 bg-border data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch", className)}
      {...props}
    />
  )
}

export { Separator }
