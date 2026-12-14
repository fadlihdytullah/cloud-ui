import type { ComponentProps } from "react"
import { CircleAlertIcon, CircleCheckIcon, InfoIcon, TriangleAlertIcon } from "lucide-react"

import { cn } from "@/lib/utils"

const variants = {
  default: { icon: InfoIcon, className: "[&>svg]:text-muted-foreground" },
  success: { icon: CircleCheckIcon, className: "[&>svg]:text-success" },
  warning: { icon: TriangleAlertIcon, className: "[&>svg]:text-warning" },
  destructive: { icon: CircleAlertIcon, className: "border-destructive/40 [&>svg]:text-destructive" },
}

function Alert({
  className,
  variant = "default",
  children,
  ...props
}: ComponentProps<"div"> & { variant?: keyof typeof variants }) {
  const { icon: Icon, className: tone } = variants[variant]
  return (
    <div
      data-slot="alert"
      role={variant === "destructive" ? "alert" : undefined}
      className={cn("flex items-start gap-2.5 rounded-lg border bg-card px-3 py-2.5 text-sm", tone, className)}
      {...props}
    >
      <Icon aria-hidden className="mt-0.5 size-4 shrink-0" />
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">{children}</div>
    </div>
  )
}

function AlertTitle({ className, ...props }: ComponentProps<"p">) {
  return <p data-slot="alert-title" className={cn("font-medium", className)} {...props} />
}

function AlertDescription({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="alert-description" className={cn("text-xs leading-5 text-muted-foreground", className)} {...props} />
}

export { Alert, AlertDescription, AlertTitle }
