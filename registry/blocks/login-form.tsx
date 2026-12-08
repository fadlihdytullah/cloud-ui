"use client"

import { useId, useRef, useState, type FormEvent, type ReactNode } from "react"

import { AppLink } from "@/lib/ui-router"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"

type LoginValues = { email: string; password: string; remember: boolean }

type LoginFormProps = {
  onSubmit: (values: LoginValues) => unknown
  error?: string
  loading?: boolean
  title?: string
  description?: string
  forgotPasswordHref?: string
  footer?: ReactNode
  className?: string
}

function LoginForm({
  onSubmit,
  error,
  loading,
  title = "Sign in",
  description,
  forgotPasswordHref,
  footer,
  className,
}: LoginFormProps) {
  const id = useId()
  const [pending, setPending] = useState(false)
  const [failed, setFailed] = useState(false)
  const busy = useRef(false)
  const submitting = loading || pending
  const message = error || (failed ? "Could not sign in. Try again." : "")

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy.current || loading) return
    const data = new FormData(event.currentTarget)
    busy.current = true
    setPending(true)
    setFailed(false)
    try {
      await onSubmit({
        email: data.get("email") as string,
        password: data.get("password") as string,
        remember: data.has("remember"),
      })
    } catch (reason) {
      const redirected = String((reason as { digest?: unknown } | null)?.digest).startsWith("NEXT_REDIRECT")
      if (!redirected) setFailed(true)
    } finally {
      busy.current = false
      setPending(false)
    }
  }

  return (
    <Card className={cn("w-full max-w-sm", className)}>
      <CardHeader>
        <CardTitle>
          <h1 className="text-lg">{title}</h1>
        </CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>
        <form method="post" className="flex flex-col gap-4" onSubmit={submit}>
          {message && (
            <p role="alert" className="rounded-md border border-destructive/40 px-3 py-2 text-sm text-destructive">
              {message}
            </p>
          )}
          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${id}-email`} className="text-sm font-medium">
              Email
            </label>
            <Input id={`${id}-email`} name="email" type="email" autoComplete="username" required />
          </div>
          <div className="flex flex-col gap-1.5">
            <div className="flex items-baseline justify-between gap-2">
              <label htmlFor={`${id}-password`} className="text-sm font-medium">
                Password
              </label>
              {forgotPasswordHref && (
                <AppLink
                  href={forgotPasswordHref}
                  className="rounded-sm text-sm text-muted-foreground underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Forgot password?
                </AppLink>
              )}
            </div>
            <Input id={`${id}-password`} name="password" type="password" autoComplete="current-password" required />
          </div>
          <label className="flex items-center gap-2 text-sm">
            <Switch name="remember" />
            Keep me signed in
          </label>
          <Button type="submit" disabled={submitting}>
            {submitting ? "Signing in…" : "Sign in"}
          </Button>
        </form>
        {footer && <div className="mt-4 text-sm text-muted-foreground">{footer}</div>}
      </CardContent>
    </Card>
  )
}

export { LoginForm, type LoginValues }
