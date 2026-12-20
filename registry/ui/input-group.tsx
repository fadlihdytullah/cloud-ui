"use client"

import type { ComponentProps } from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"

import { cn } from "@/lib/utils"

// One field frame around an input and its addons (an icon, a unit such as "Rp", a button); the frame takes the focus ring.
function InputGroup({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="input-group"
      role="group"
      className={cn(
        "flex h-(--control-h) w-full min-w-0 items-center rounded-md border border-input bg-background text-sm transition-colors duration-150 focus-within:border-ring focus-within:ring-1 focus-within:ring-ring has-[[data-invalid]]:border-destructive has-[[data-invalid]]:focus-within:ring-destructive has-[[aria-invalid=true]]:border-destructive has-[[aria-invalid=true]]:focus-within:ring-destructive has-[:disabled]:opacity-50 max-md:pointer-coarse:h-10",
        className
      )}
      {...props}
    />
  )
}

function InputGroupInput({ className, ...props }: ComponentProps<typeof InputPrimitive>) {
  return (
    <InputPrimitive
      data-slot="input-group-input"
      className={cn(
        "h-full min-w-0 flex-1 bg-transparent px-2 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed max-md:pointer-coarse:text-base",
        className
      )}
      {...props}
    />
  )
}

function InputGroupAddon({ className, align = "start", ...props }: ComponentProps<"div"> & { align?: "start" | "end" }) {
  return (
    <div
      data-slot="input-group-addon"
      data-align={align}
      className={cn(
        "flex shrink-0 items-center gap-1.5 text-muted-foreground select-none [&_svg]:size-4 [&_svg]:shrink-0 data-[align=end]:order-last data-[align=end]:pr-2 data-[align=start]:pl-2",
        className
      )}
      {...props}
    />
  )
}

export { InputGroup, InputGroupAddon, InputGroupInput }
