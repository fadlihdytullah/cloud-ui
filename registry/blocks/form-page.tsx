import type { ComponentProps, ReactNode } from "react"
import { Form } from "@base-ui/react/form"

import { cn } from "@/lib/utils"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

// A long form in a 672px column: FormSection per topic, FormActions pinned at the bottom so Submit never scrolls away.
// Base UI Form: no browser bubbles; each Field shows its FieldError, focus goes to the first invalid control, onSubmit runs only when valid.
function FormPage({ className, ...props }: Omit<Form.Props, "className"> & { className?: string }) {
  return <Form data-slot="form-page" className={cn("mx-auto flex w-full max-w-2xl flex-col gap-6", className)} {...props} />
}

function FormSection({ title, description, children, className }: { title: ReactNode; description?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <Card variant="framed" data-slot="form-section">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>
        <div className={cn("grid gap-4 p-4", className)}>{children}</div>
      </CardContent>
    </Card>
  )
}

function FormActions({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="form-actions"
      className={cn("sticky bottom-0 z-10 flex items-center justify-end gap-2 border-t bg-background/90 py-3 backdrop-blur", className)}
      {...props}
    />
  )
}

export { FormActions, FormPage, FormSection }
