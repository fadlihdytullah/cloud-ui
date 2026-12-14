import type { ComponentProps, ReactNode } from "react"

import { cn } from "@/lib/utils"

function Empty({
  icon,
  title,
  description,
  action,
  className,
  ...props
}: Omit<ComponentProps<"div">, "title"> & { icon?: ReactNode; title: ReactNode; description?: ReactNode; action?: ReactNode }) {
  return (
    <div
      data-slot="empty"
      className={cn("flex flex-col items-center gap-1 rounded-lg border border-dashed px-4 py-12 text-center", className)}
      {...props}
    >
      {icon && (
        <span aria-hidden className="mb-2 grid size-10 place-items-center rounded-lg bg-foreground/10 text-muted-foreground [&_svg]:size-5">
          {icon}
        </span>
      )}
      <h3 className="text-sm font-medium">{title}</h3>
      {description && <p className="max-w-sm text-sm text-pretty text-muted-foreground">{description}</p>}
      {action && <div className="mt-3 flex flex-wrap justify-center gap-2">{action}</div>}
    </div>
  )
}

export { Empty }
