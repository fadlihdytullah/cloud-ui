"use client"

import { Toast as ToastPrimitive } from "@base-ui/react/toast"
import { XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

const toast = ToastPrimitive.createToastManager()

function ToastList() {
  const { toasts } = ToastPrimitive.useToastManager()

  return toasts.map((item) => (
    <ToastPrimitive.Root
      key={item.id}
      toast={item}
      data-slot="toast"
      className="group flex translate-x-(--toast-swipe-movement-x) translate-y-(--toast-swipe-movement-y) items-start gap-2.5 rounded-lg border bg-popover py-2.5 pr-2.5 pl-3 text-popover-foreground shadow-lg outline-none transition-[opacity,translate] duration-200 ease-out data-ending-style:data-[swipe-direction=right]:translate-x-[calc(var(--toast-swipe-movement-x)+110%)] data-ending-style:data-[swipe-direction=down]:translate-y-[calc(var(--toast-swipe-movement-y)+110%)] focus-visible:outline-2 focus-visible:outline-ring data-ending-style:opacity-0 data-limited:hidden data-starting-style:translate-y-2 data-starting-style:opacity-0"
    >
      <span
        aria-hidden
        className="mt-1.5 size-2 shrink-0 rounded-full bg-muted-foreground group-data-[type=error]:bg-destructive group-data-[type=success]:bg-success group-data-[type=warning]:bg-warning"
      />
      <ToastPrimitive.Content className="flex min-w-0 flex-1 flex-col gap-0.5">
        <ToastPrimitive.Title className="text-sm font-medium" />
        <ToastPrimitive.Description className="text-xs text-muted-foreground" />
        <ToastPrimitive.Action render={<Button variant="outline" size="sm" className="mt-1 self-start" />} />
      </ToastPrimitive.Content>
      <ToastPrimitive.Close render={<Button variant="ghost" size="icon-sm" />} aria-label="Dismiss">
        <XIcon />
      </ToastPrimitive.Close>
    </ToastPrimitive.Root>
  ))
}

function Toaster(props: Omit<ToastPrimitive.Provider.Props, "children" | "toastManager">) {
  return (
    <ToastPrimitive.Provider toastManager={toast} {...props}>
      <ToastPrimitive.Portal>
        <ToastPrimitive.Viewport
          data-slot="toast-viewport"
          className="fixed right-4 bottom-4 z-60 flex w-[calc(100%-2rem)] max-w-sm flex-col-reverse gap-2 outline-none max-md:pointer-coarse:bottom-[max(1rem,env(safe-area-inset-bottom))]"
        >
          <ToastList />
        </ToastPrimitive.Viewport>
      </ToastPrimitive.Portal>
    </ToastPrimitive.Provider>
  )
}

export { toast, Toaster }
