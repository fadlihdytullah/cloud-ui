"use client"

import { useState } from "react"

import { Field, FieldLabel } from "@/components/ui/field"
import { PasswordInput, PasswordRules } from "@/components/ui/password-input"

export default function PasswordRulesOnly() {
  const [password, setPassword] = useState("")
  return (
    <Field className="w-full max-w-sm">
      <FieldLabel>New password</FieldLabel>
      <PasswordInput autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} />
      <PasswordRules value={password} />
    </Field>
  )
}
