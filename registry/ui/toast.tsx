"use client"

import { Toast as ToastPrimitive } from "@base-ui/react/toast"
import { XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { cn } from "@/lib/utils"

const toast = ToastPrimitive.createToastManager()

function ToastList() {
  const { toasts } = ToastPrimitive.useToastManager()

  return toasts.map((item) => (
    <ToastPrimitive.Root
      key={item.id}
      toast={item}
      data-slot="toast"
      className={cn(
        // Stack: front toast on top, the ones behind peek above it, slightly smaller. Hovering the stack spreads it out.
        "group absolute right-0 bottom-0 z-[calc(100-var(--toast-index))] flex h-(--height) w-full origin-bottom rounded-lg border bg-popover py-2.5 pr-2.5 pl-3 text-popover-foreground shadow-lg outline-none select-none",
        "[--gap:0.5rem] [--height:var(--toast-frontmost-height,var(--toast-height))] [--peek:0.625rem] [--scale:calc(max(0,1-(var(--toast-index)*0.05)))]",
        "[transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-((1-var(--scale))*var(--height))))_scale(var(--scale))]",
        "data-expanded:h-(--toast-height) data-expanded:[transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-var(--toast-offset-y)-(var(--toast-index)*var(--gap))))]",
        // Keeps the hover alive in the gaps between spread toasts.
        "after:absolute after:top-full after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full",
        "transition-[transform,opacity,height] duration-300 ease-out data-ending-style:duration-200 focus-visible:outline-2 focus-visible:outline-ring",
        // Enter from below, leave the way it came or the way it was swiped.
        "data-starting-style:[transform:translateY(150%)] data-ending-style:opacity-0 data-limited:opacity-0",
        "[&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(150%)]",
        "data-ending-style:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))]",
        "data-ending-style:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+110%))]"
      )}
    >
      {/* Content holds everything, so toasts behind the front one show only their edge. */}
      <ToastPrimitive.Content className="flex min-w-0 flex-1 items-start gap-2.5 transition-opacity duration-200 ease-out data-behind:pointer-events-none data-behind:opacity-0 data-expanded:pointer-events-auto data-expanded:opacity-100">
        {item.type === "loading" ? (
          <Spinner className="mt-0.5 text-muted-foreground" />
        ) : (
          <span
            aria-hidden
            className="mt-1.5 size-2 shrink-0 rounded-full bg-muted-foreground group-data-[type=error]:bg-destructive group-data-[type=success]:bg-success group-data-[type=warning]:bg-warning"
          />
        )}
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <ToastPrimitive.Title className="text-sm font-medium" />
          <ToastPrimitive.Description className="text-xs text-muted-foreground" />
          <ToastPrimitive.Action render={<Button variant="outline" size="sm" className="mt-1 self-start" />} />
        </div>
        <ToastPrimitive.Close render={<Button variant="ghost" size="icon-sm" />} aria-label="Dismiss">
          <XIcon />
        </ToastPrimitive.Close>
      </ToastPrimitive.Content>
    </ToastPrimitive.Root>
  ))
}

function Toaster(props: Omit<ToastPrimitive.Provider.Props, "children" | "toastManager">) {
  return (
    <ToastPrimitive.Provider toastManager={toast} {...props}>
      <ToastPrimitive.Portal>
        <ToastPrimitive.Viewport
          data-slot="toast-viewport"
          className="fixed right-4 bottom-4 z-60 w-[calc(100%-2rem)] max-w-sm outline-none max-md:pointer-coarse:bottom-[max(1rem,env(safe-area-inset-bottom))]"
        >
          <ToastList />
        </ToastPrimitive.Viewport>
      </ToastPrimitive.Portal>
    </ToastPrimitive.Provider>
  )
}

export { toast, Toaster }
