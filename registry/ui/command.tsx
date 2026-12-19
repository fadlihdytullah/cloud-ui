"use client"

import { createContext, useContext, useRef, type ComponentProps, type ReactNode } from "react"
import { Autocomplete as AutocompletePrimitive } from "@base-ui/react/autocomplete"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { SearchIcon } from "lucide-react"

import { cn } from "@/lib/utils"

const CloseContext = createContext<() => void>(() => {})

function CommandDialog(props: Omit<DialogPrimitive.Root.Props, "actionsRef">) {
  const actions = useRef<DialogPrimitive.Root.Actions>(null)
  return (
    <CloseContext value={() => actions.current?.close()}>
      <DialogPrimitive.Root actionsRef={actions} {...props} />
    </CloseContext>
  )
}

function CommandTrigger(props: DialogPrimitive.Trigger.Props) {
  return <DialogPrimitive.Trigger data-slot="command-trigger" {...props} />
}

type CommandContentProps<Item> = Omit<
  AutocompletePrimitive.Root.Props<Item>,
  "items" | "open" | "defaultOpen" | "onOpenChange" | "inline" | "autoHighlight" | "keepHighlight"
> & {
  title: string
  className?: string
}

function CommandContent<Groups extends readonly { items: readonly unknown[] }[]>(
  props: CommandContentProps<Groups[number]["items"][number]> & { items: Groups }
): ReactNode
function CommandContent<Item>(props: CommandContentProps<Item> & { items?: readonly Item[] }): ReactNode
function CommandContent({ title, className, children, ...props }: CommandContentProps<unknown> & { items?: readonly unknown[] }) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop className="fixed inset-0 z-50 bg-overlay" />
      <DialogPrimitive.Popup
        data-slot="command-content"
        className={cn(
          "fixed top-[12dvh] left-1/2 z-50 flex max-h-[76dvh] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 flex-col overflow-hidden rounded-xl border bg-background text-foreground shadow-lg outline-none",
          className
        )}
      >
        <DialogPrimitive.Title className="sr-only">{title}</DialogPrimitive.Title>
        <AutocompletePrimitive.Root open inline autoHighlight="always" keepHighlight {...props}>
          {children}
        </AutocompletePrimitive.Root>
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  )
}

function CommandInput({ className, ...props }: AutocompletePrimitive.Input.Props) {
  return (
    <div data-slot="command-input" className="relative shrink-0 border-b">
      <SearchIcon aria-hidden className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
      <AutocompletePrimitive.Input
        className={cn(
          "h-12 w-full bg-transparent pr-4 pl-10 text-base outline-none placeholder:text-muted-foreground md:text-sm",
          className
        )}
        {...props}
      />
    </div>
  )
}

function CommandList({ className, ...props }: AutocompletePrimitive.List.Props) {
  return (
    <AutocompletePrimitive.List
      data-slot="command-list"
      className={cn("min-h-0 scroll-py-1.5 overflow-y-auto overscroll-contain p-1.5 data-empty:p-0", className)}
      {...props}
    />
  )
}

function CommandGroup<Item>({
  heading,
  items,
  children,
  className,
  ...props
}: Omit<AutocompletePrimitive.Group.Props, "items" | "children"> & {
  heading?: ReactNode
  items: readonly Item[]
  children: (item: Item, index: number) => ReactNode
}) {
  return (
    <AutocompletePrimitive.Group data-slot="command-group" items={items} className={cn("not-last:mb-1.5", className)} {...props}>
      {heading && (
        <AutocompletePrimitive.GroupLabel className="px-3 pt-1.5 pb-1 text-xs font-medium text-muted-foreground">
          {heading}
        </AutocompletePrimitive.GroupLabel>
      )}
      <AutocompletePrimitive.Collection>{children}</AutocompletePrimitive.Collection>
    </AutocompletePrimitive.Group>
  )
}

function CommandItem({ className, onClick, ...props }: AutocompletePrimitive.Item.Props) {
  const close = useContext(CloseContext)
  return (
    <AutocompletePrimitive.Item
      data-slot="command-item"
      onClick={(event) => {
        onClick?.(event)
        close()
      }}
      className={cn(
        "flex min-h-8 cursor-default items-center gap-2 rounded-sm px-3 text-sm outline-none select-none data-disabled:pointer-events-none data-disabled:opacity-50 data-highlighted:bg-hover max-md:pointer-coarse:min-h-10 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function CommandEmpty({ className, ...props }: AutocompletePrimitive.Empty.Props) {
  return (
    <AutocompletePrimitive.Empty
      data-slot="command-empty"
      className={cn("px-4 py-8 text-center text-sm text-muted-foreground empty:hidden", className)}
      {...props}
    />
  )
}

function CommandShortcut({ className, ...props }: ComponentProps<"kbd">) {
  return <kbd data-slot="command-shortcut" className={cn("ml-auto font-sans text-xs text-muted-foreground", className)} {...props} />
}

export {
  CommandContent,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
  CommandTrigger,
  type CommandContentProps,
}
