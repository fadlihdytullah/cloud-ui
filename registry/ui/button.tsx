import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// Solid buttons: a fill (`--btn`) under a 20% sheen, a hairline highlight on top, a 0.5px light ring and a 1px drop, in that order.
// Hover and press darken the fill by 24% and 40%.
const solid =
  "bg-(color:--btn) bg-linear-to-b from-solid-foreground/20 to-solid-foreground/0 bg-origin-border shadow-[0_-0.5px_0_color-mix(in_oklab,var(--color-solid-foreground)_30%,transparent),0_0_0_0.5px_color-mix(in_oklab,var(--color-solid-foreground)_40%,transparent),0_1px_2px_var(--color-shade)] [text-shadow:0_0.5px_0.5px_color-mix(in_oklab,black_30%,transparent)] hover:bg-[color-mix(in_oklab,var(--btn),black_24%)] active:bg-[color-mix(in_oklab,var(--btn),black_40%)] data-popup-open:bg-[color-mix(in_oklab,var(--btn),black_24%)]"

const variants = cva(
  "relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-md border border-transparent text-sm font-medium tracking-[-0.04px] whitespace-nowrap transition-[color,background-color,scale] duration-150 select-none active:scale-[0.97] hover:[transition-duration:0ms,0ms,150ms] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        /** Tonal glass: the quiet everyday button. */
        default:
          "bg-tonal text-foreground hover:bg-tonal-hover data-popup-open:bg-tonal-hover before:pointer-events-none before:absolute before:-inset-px before:rounded-[inherit] before:bg-linear-to-b before:from-foreground/15 before:to-transparent before:to-75% before:p-[0.5px] before:[mask:linear-gradient(#000_0_0)_content-box_exclude,linear-gradient(#000_0_0)]",
        /** The one main action on a screen. */
        primary: `[--btn:var(--color-solid)] text-solid-foreground ${solid}`,
        /** Raised surface for actions side by side: sign-in providers, pagination, toolbars. */
        outline:
          "bg-foreground/5 text-foreground ring-[0.5px] ring-foreground/20 shadow-[0_-0.5px_0_var(--color-pressed),0_1px_2px_var(--color-shade)] hover:bg-foreground/10 active:bg-foreground/15 data-popup-open:bg-foreground/10",
        ghost:
          "text-muted-foreground hover:bg-hover hover:text-foreground aria-pressed:bg-pressed aria-pressed:text-foreground data-popup-open:bg-pressed data-popup-open:text-foreground",
        /** Confirms a destructive action. Inside menus and rows, use a ghost button with destructive text instead. */
        destructive: `[--btn:var(--color-destructive)] text-destructive-foreground ${solid}`,
        link: "text-primary underline-offset-4 hover:underline active:scale-100",
      },
      size: {
        default: "h-(--control-h) px-[11px] max-md:pointer-coarse:h-10",
        sm: "h-[calc(var(--control-h)-0.25rem)] rounded-sm px-[9px] text-xs max-md:pointer-coarse:h-8",
        lg: "h-[calc(var(--control-h)+0.25rem)] px-[15px] max-md:pointer-coarse:h-11",
        icon: "size-(--control-h) max-md:pointer-coarse:size-10",
        "icon-sm": "size-[calc(var(--control-h)-0.25rem)] rounded-sm max-md:pointer-coarse:size-8",
      },
    },
    compoundVariants: [{ variant: "link", className: "h-auto px-0" }],
    defaultVariants: { variant: "default", size: "default" },
  }
)

const buttonVariants = (props?: Parameters<typeof variants>[0]) => cn(variants(props))

function Button({
  className,
  variant,
  size,
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return <ButtonPrimitive data-slot="button" className={buttonVariants({ variant, size, className })} {...props} />
}

export { Button, buttonVariants }
