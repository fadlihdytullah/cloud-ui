import { Form as FormPrimitive } from "@base-ui/react/form"

import { cn } from "@/lib/utils"

type FormProps<Values extends FormPrimitive.Values = FormPrimitive.Values> = Omit<FormPrimitive.Props<Values>, "className"> & {
  className?: string
}

function Form<Values extends FormPrimitive.Values = FormPrimitive.Values>({ className, ...props }: FormProps<Values>) {
  return <FormPrimitive<Values> data-slot="form" className={cn("flex flex-col gap-4", className)} {...props} />
}

export { Form, type FormProps }
