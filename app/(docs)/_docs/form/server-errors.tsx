"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Form } from "@/components/ui/form"
import { Input } from "@/components/ui/input"

const taken = "harbor-storefront"

export default function FormServerErrors() {
  const [errors, setErrors] = useState<Record<string, string>>({})

  function create({ name }: { name: string }) {
    setErrors(name === taken ? { name: `${taken} is taken. Try ${taken}-2.` } : {})
  }

  return (
    <Form className="w-full max-w-sm" errors={errors} onFormSubmit={create}>
      <Field name="name">
        <FieldLabel>Project name</FieldLabel>
        <Input defaultValue={taken} />
        <FieldError />
      </Field>
      <Button type="submit" variant="primary" className="self-start">
        Create project
      </Button>
    </Form>
  )
}
