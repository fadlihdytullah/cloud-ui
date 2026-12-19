"use client"

import { useState, type FormEvent } from "react"
import { Form } from "@base-ui/react/form"

import { Alert, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { PasswordInput } from "@/components/ui/password-input"

export default function AlertFormError() {
  const [wrong, setWrong] = useState(true)

  // Stands in for the server answer: any email and password are rejected here.
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setWrong(true)
  }

  return (
    <Form className="flex w-full max-w-sm flex-col gap-4" onSubmit={submit}>
      {wrong && (
        <Alert variant="destructive">
          <AlertTitle>That email or password is wrong.</AlertTitle>
        </Alert>
      )}
      <Field>
        <FieldLabel>Email</FieldLabel>
        <Input name="email" type="email" autoComplete="username" required defaultValue="rani@shop.harbor.example" onChange={() => setWrong(false)} />
        <FieldError match="valueMissing">Enter your email.</FieldError>
        <FieldError match="typeMismatch">Enter an email such as you@company.example.</FieldError>
      </Field>
      <Field>
        <FieldLabel>Password</FieldLabel>
        <PasswordInput name="password" autoComplete="current-password" required onChange={() => setWrong(false)} />
        <FieldError match="valueMissing">Enter your password.</FieldError>
      </Field>
      <Button type="submit" variant="primary">
        Sign in
      </Button>
    </Form>
  )
}
