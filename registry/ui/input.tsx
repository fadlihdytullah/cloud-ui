import type { ComponentProps } from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"

import { cn } from "@/lib/utils"

function Input({ className, ...props }: ComponentProps<typeof InputPrimitive>) {
  return (
    <InputPrimitive
      data-slot="input"
      className={cn(
        "h-(--control-h) w-full min-w-0 rounded-md border border-input bg-background px-2 text-sm transition-colors duration-150 outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive data-invalid:border-destructive data-invalid:focus-visible:ring-destructive max-md:pointer-coarse:h-10 max-md:pointer-coarse:text-base",
        "[&[type=file]]:cursor-pointer [&[type=file]]:p-[3px] [&[type=file]]:text-muted-foreground file:mr-2.5 file:h-full file:cursor-pointer file:rounded-sm file:border-0 file:bg-tonal file:px-2.5 file:text-xs file:font-medium file:text-foreground file:transition-colors file:duration-150 hover:file:bg-tonal-hover",
        className
      )}
      {...props}
    />
  )
}

export { Input }
