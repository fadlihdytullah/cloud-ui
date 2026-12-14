import type { ComponentProps } from "react"
import { Field as FieldPrimitive } from "@base-ui/react/field"

import { cn } from "@/lib/utils"

function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <FieldPrimitive.Control
      data-slot="textarea"
      render={<textarea {...props} />}
      className={cn(
        "field-sizing-content min-h-16 w-full min-w-0 resize-y rounded-md border border-input bg-background px-2 py-1.5 text-sm transition-colors duration-150 outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive data-invalid:focus-visible:ring-destructive data-invalid:border-destructive max-md:pointer-coarse:text-base",
        className
      )}
    />
  )
}

export { Textarea }
