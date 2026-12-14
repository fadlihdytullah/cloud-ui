"use client"

import { useState } from "react"

import { Field, FieldLabel } from "@/components/ui/field"
import { PasswordInput, PasswordMeter, PasswordRules } from "@/components/ui/password-input"

export default function PasswordSignUp() {
  const [password, setPassword] = useState("harbor-pine")
  return (
    <Field className="w-full max-w-sm">
      <FieldLabel>New password</FieldLabel>
      <PasswordInput autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} />
      <PasswordMeter value={password} />
      <PasswordRules value={password} />
    </Field>
  )
}
