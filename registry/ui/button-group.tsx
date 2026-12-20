import type { ComponentProps } from "react"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Separator } from "@/components/ui/separator"

// Children share their edges: inner corners square off and the edges sit side by side, so they read as one hairline.
// An input (or a text label) beside another child drops its border on the shared side, so the seam isn't doubled.
// Write every class in full, Tailwind can't read built-up strings.
const buttonGroupVariants = cva("flex w-fit items-stretch *:focus-visible:relative *:focus-visible:z-10 has-[>[data-slot=button-group]]:gap-2", {
  variants: {
    orientation: {
      horizontal:
        "[&>*:not(:first-child)]:rounded-l-none [&>*:not(:last-child)]:rounded-r-none [&>:is([data-slot=input],[data-slot=button-group-text]):not(:last-child)]:border-r-0 [&>[data-slot=input]:not(:first-child)]:border-l-0",
      vertical:
        "flex-col [&>*:not(:first-child)]:rounded-t-none [&>*:not(:last-child)]:rounded-b-none [&>:is([data-slot=input],[data-slot=button-group-text]):not(:last-child)]:border-b-0 [&>[data-slot=input]:not(:first-child)]:border-t-0",
    },
  },
  defaultVariants: { orientation: "horizontal" },
})

function ButtonGroup({ className, orientation, ...props }: ComponentProps<"div"> & VariantProps<typeof buttonGroupVariants>) {
  return (
    <div
      data-slot="button-group"
      role="group"
      data-orientation={orientation ?? "horizontal"}
      className={cn(buttonGroupVariants({ orientation }), className)}
      {...props}
    />
  )
}

/** A static label that sits in the group like a button: a unit, a prefix such as "https://". Use `render` for a label element. */
function ButtonGroupText({ className, render = <div />, ...props }: useRender.ComponentProps<"div">) {
  return useRender({
    defaultTagName: "div",
    render,
    props: {
      "data-slot": "button-group-text",
      className: cn(
        "flex h-(--control-h) items-center gap-1.5 rounded-md border border-input bg-tonal px-2.5 text-sm font-medium whitespace-nowrap text-foreground max-md:pointer-coarse:h-10 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
        className
      ),
      ...props,
    },
  })
}

/** Divides buttons that have no border of their own (default, primary); outline buttons don't need one. */
function ButtonGroupSeparator({ className, orientation = "vertical", ...props }: Omit<ComponentProps<typeof Separator>, "children">) {
  return <Separator data-slot="button-group-separator" orientation={orientation} className={cn("bg-input", className)} {...props} />
}

export { ButtonGroup, ButtonGroupSeparator, ButtonGroupText, buttonGroupVariants }
