"use client"

import { useState } from "react"

import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Textarea } from "@/components/ui/textarea"

const max = 140

export default function TextareaLimit() {
  const [text, setText] = useState("")
  return (
    <Field className="w-full max-w-sm">
      <FieldLabel>Status message</FieldLabel>
      <Textarea maxLength={max} value={text} onChange={(event) => setText(event.target.value)} placeholder="Scheduled maintenance tonight from 22:00." />
      <FieldDescription className="tabular-nums">{max - text.length} characters left</FieldDescription>
    </Field>
  )
}
