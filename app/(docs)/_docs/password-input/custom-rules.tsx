"use client"

import { useState } from "react"

import { Field, FieldLabel } from "@/components/ui/field"
import { PasswordInput, PasswordRules, type PasswordRule } from "@/components/ui/password-input"

// Keep these in step with the server's validation rules.
const rules: PasswordRule[] = [
  { label: "At least 12 characters", test: (value) => value.length >= 12 },
  { label: "One number", test: (value) => /\d/.test(value) },
  { label: "Not the project name", test: (value) => !value.toLowerCase().includes("harbor") },
]

export default function PasswordCustomRules() {
  const [password, setPassword] = useState("")
  return (
    <Field className="w-full max-w-sm">
      <FieldLabel>Database password</FieldLabel>
      <PasswordInput autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} />
      <PasswordRules value={password} rules={rules} />
    </Field>
  )
}
