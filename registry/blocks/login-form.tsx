"use client"

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react"
import { Form } from "@base-ui/react/form"

import { AppLink } from "@/lib/ui-router"
import { cn } from "@/lib/utils"
import { Alert, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { PasswordInput } from "@/components/ui/password-input"
import { Separator } from "@/components/ui/separator"
import { Spinner } from "@/components/ui/spinner"

type LoginValues = { email: string; password: string; remember: boolean }

type LoginFormProps = {
  onSubmit: (values: LoginValues) => unknown
  error?: string
  loading?: boolean
  /** Brand mark shown centred above the title. */
  logo?: ReactNode
  title?: string
  description?: string
  forgotPasswordHref?: string
  /** Sign-in provider buttons (Google, GitHub), shown above the form with an "or with email" divider. */
  providers?: ReactNode
  footer?: ReactNode
  className?: string
}

function LoginForm({
  onSubmit,
  error,
  loading,
  logo,
  title = "Sign in",
  description,
  forgotPasswordHref,
  providers,
  footer,
  className,
}: LoginFormProps) {
  const [pending, setPending] = useState(false)
  const [failed, setFailed] = useState(false)
  const busy = useRef(false)
  const submitting = loading || pending
  const message = error || (failed ? "Could not sign in. Try again." : "")
  const email = useRef<HTMLInputElement>(null)
  // The submit button is disabled while signing in, so focus would fall to <body>; put it back on the email to retry.
  useEffect(() => {
    if (message && !submitting) email.current?.focus()
  }, [message, submitting])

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
    <div className={cn("flex w-full max-w-sm flex-col gap-8", className)}>
      <header className="flex flex-col items-center gap-5 text-center">
        {logo}
        <div className="flex flex-col gap-1">
          <h1 className="text-xl font-semibold tracking-tight">{title}</h1>
          {description && <p className="text-sm text-pretty text-muted-foreground">{description}</p>}
        </div>
      </header>
      {providers && (
        <div className="-mb-4 flex flex-col gap-4">
          <div className="flex flex-col gap-2">{providers}</div>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <Separator className="flex-1" />
            or with email
            <Separator className="flex-1" />
          </div>
        </div>
      )}
      <Form method="post" className="flex flex-col gap-4" onSubmit={submit}>
        {message && (
          <Alert variant="destructive">
            <AlertTitle>{message}</AlertTitle>
          </Alert>
        )}
        {/* aria-invalid, not Field invalid: an invalid Field would block the next submit. */}
        <Field>
          <FieldLabel>Email</FieldLabel>
          <Input ref={email} name="email" type="email" autoComplete="username" required aria-invalid={!!message || undefined} />
          <FieldError match="valueMissing">Enter your email.</FieldError>
          <FieldError match="typeMismatch">Enter an email such as you@company.example.</FieldError>
        </Field>
        <Field>
          <div className="flex items-baseline justify-between gap-2">
            <FieldLabel>Password</FieldLabel>
            {forgotPasswordHref && (
              <AppLink
                href={forgotPasswordHref}
                className="rounded-sm text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-ring"
              >
                Forgot password?
              </AppLink>
            )}
          </div>
          <PasswordInput name="password" autoComplete="current-password" required aria-invalid={!!message || undefined} />
          <FieldError match="valueMissing">Enter your password.</FieldError>
        </Field>
        <label className="flex items-center gap-2.5 text-sm text-muted-foreground">
          <Checkbox name="remember" />
          Keep me signed in
        </label>
        <Button type="submit" variant="primary" size="lg" className="mt-1" disabled={submitting}>
          {submitting && <Spinner aria-hidden />}
          {submitting ? "Signing in…" : "Sign in"}
        </Button>
      </Form>
      {footer && <div className="text-center text-sm text-muted-foreground">{footer}</div>}
    </div>
  )
}

export { LoginForm, type LoginValues }
