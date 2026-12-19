"use client"

import { useState, type FormEvent } from "react"

import { AppLink } from "@/lib/ui-router"
import { AppLogo } from "@/components/pages/logo"
import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { PasswordInput, PasswordMeter, PasswordRules, passwordRules } from "@/components/ui/password-input"
import { Separator } from "@/components/ui/separator"
import { Spinner } from "@/components/ui/spinner"
import { toast, Toaster } from "@/components/ui/toast"

import { ThemeToggle } from "@/components/pages/theme-toggle"

export function SignUpPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [tried, setTried] = useState(false)
  const [creating, setCreating] = useState(false)
  const weak = !passwordRules.every((rule) => rule.test(password))
  const emailError = !email.trim() ? "Enter your work email." : /^\S+@\S+\.\S+$/.test(email.trim()) ? "" : "Enter an email such as you@company.example."

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setTried(true)
    if (weak || emailError) return
    setCreating(true)
    await new Promise((done) => setTimeout(done, 800))
    location.assign("/examples/dashboard")
  }

  const provider = (name: string) => () => toast.add({ title: `${name} sign-in is not part of this preview` })

  return (
    <div className="flex min-h-dvh flex-col bg-frame">
      <header className="flex h-12 items-center justify-end px-3">
        <ThemeToggle />
      </header>
      <main className="grid flex-1 place-items-center px-4 pb-16">
        <div className="flex w-full max-w-sm flex-col gap-8">
          <header className="flex flex-col items-center gap-5 text-center">
            <AppLink
              href="/examples/dashboard"
              aria-label="Harbor home"
              className="rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <AppLogo size={36} />
            </AppLink>
            <div className="flex flex-col gap-1">
              <h1 className="text-xl font-semibold tracking-tight">Create your Harbor account</h1>
              <p className="text-sm text-muted-foreground">Free for your first three projects.</p>
            </div>
          </header>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Button variant="outline" size="lg" onClick={provider("Google")}>
                Continue with Google
              </Button>
              <Button variant="outline" size="lg" onClick={provider("GitHub")}>
                Continue with GitHub
              </Button>
            </div>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <Separator className="flex-1" />
              or with email
              <Separator className="flex-1" />
            </div>
            <form noValidate onSubmit={submit} className="flex flex-col gap-4">
              <Field invalid={tried && !!emailError}>
                <FieldLabel>Work email</FieldLabel>
                <Input
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.example"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
                <FieldError match={tried && !!emailError}>{emailError}</FieldError>
              </Field>
              <Field invalid={tried && weak}>
                <FieldLabel>Password</FieldLabel>
                <PasswordInput name="password" autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} />
                <PasswordMeter value={password} />
                <PasswordRules value={password} />
                <FieldError match={tried && weak}>Meet both rules to continue.</FieldError>
              </Field>
              <Button type="submit" variant="primary" size="lg" className="mt-1" disabled={creating}>
                {creating && <Spinner aria-hidden />}
                {creating ? "Creating account…" : "Create account"}
              </Button>
            </form>
          </div>
          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <AppLink href="/examples/sign-in" className="text-foreground underline underline-offset-4">
              Sign in
            </AppLink>
          </p>
        </div>
      </main>
      <Toaster />
    </div>
  )
}
