"use client"

import { useState } from "react"

import { AppLink } from "@/lib/ui-router"
import { AppLogo } from "@/components/pages/logo"
import { LoginForm } from "@/components/blocks/login-form"
import { Button } from "@/components/ui/button"
import { toast, Toaster } from "@/components/ui/toast"

import { ThemeToggle } from "@/components/pages/theme-toggle"

export function SignInPage() {
  const [error, setError] = useState<string>()
  const provider = (name: string) => () => toast.add({ title: `${name} sign-in is not part of this preview` })

  return (
    <div className="flex min-h-dvh flex-col bg-frame">
      <header className="flex h-12 items-center justify-end px-3">
        <ThemeToggle />
      </header>
      <main className="grid flex-1 place-items-center px-4 pb-16">
        <LoginForm
          logo={
            <AppLink
              href="/examples/dashboard"
              aria-label="Harbor home"
              className="rounded-md outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <AppLogo size={36} />
            </AppLink>
          }
          title="Sign in to Harbor"
          description="Use your work email. The password “demo” signs in."
          forgotPasswordHref="/examples/sign-in"
          providers={
            <>
              <Button variant="outline" size="lg" onClick={provider("Google")}>
                Continue with Google
              </Button>
              <Button variant="outline" size="lg" onClick={provider("GitHub")}>
                Continue with GitHub
              </Button>
            </>
          }
          error={error}
          footer={
            <>
              No account yet?{" "}
              <AppLink href="/examples/sign-up" className="text-foreground underline underline-offset-4">
                Create one
              </AppLink>
            </>
          }
          onSubmit={async ({ password }) => {
            setError(undefined)
            await new Promise((done) => setTimeout(done, 800))
            if (password !== "demo") setError("Email or password is incorrect.")
            else location.assign("/examples/dashboard")
          }}
        />
      </main>
      <Toaster />
    </div>
  )
}
