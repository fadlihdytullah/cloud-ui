import type { ComponentProps } from "react"
import { LoaderCircleIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Busy indicator for a button or a short wait. Use Skeleton for content that is loading.
 * Decorative by default, so a button's own text stays its name; give it an aria-label when it stands alone.
 */
function Spinner({ className, ...props }: ComponentProps<"svg">) {
  const alone = Boolean(props["aria-label"])
  return (
    <LoaderCircleIcon
      data-slot="spinner"
      role={alone ? "status" : undefined}
      aria-hidden={alone ? undefined : true}
      className={cn("size-4 animate-spin motion-reduce:animate-none", className)}
      {...props}
    />
  )
}

export { Spinner }
