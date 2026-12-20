"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Form } from "@/components/ui/form"
import { Input } from "@/components/ui/input"

export default function FormBasic() {
  const [sent, setSent] = useState("")

  return (
    <Form className="w-full max-w-sm" onFormSubmit={({ email }: { email: string }) => setSent(email)}>
      <Field name="email">
        <FieldLabel>Work email</FieldLabel>
        <Input type="email" required placeholder="name@harbor.example" onChange={() => setSent("")} />
        <FieldError match="valueMissing">Enter their work email.</FieldError>
        <FieldError match="typeMismatch">Enter an email such as name@harbor.example.</FieldError>
      </Field>
      <div className="flex items-center gap-3">
        <Button type="submit" variant="primary">
          Send invite
        </Button>
        <p role="status" className="min-w-0 text-sm wrap-break-word text-muted-foreground">
          {sent && `Invite sent to ${sent}.`}
        </p>
      </div>
    </Form>
  )
}
