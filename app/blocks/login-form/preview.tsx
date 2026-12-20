"use client"

import { useState } from "react"

import { LoginForm } from "@/registry/blocks/login-form"
import { Button } from "@/components/ui/button"

const hint = "Preview: the password “demo” signs in, any other fails."

export function LoginPreview() {
  const [error, setError] = useState<string>()
  const [message, setMessage] = useState(hint)
  const provider = (name: string) => () => setMessage(`${name} sign-in is not part of this preview.`)

  return (
    <div className="flex flex-col items-center gap-3 px-4 py-16">
      <LoginForm
        description="Use your Harbor & Pine work account."
        forgotPasswordHref="/blocks/login-form"
        error={error}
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
        onSubmit={async ({ email, password }) => {
          setError(undefined)
          setMessage(hint)
          await new Promise((done) => setTimeout(done, 900))
          if (password === "demo") setMessage(`Signed in as ${email} (preview only).`)
          else setError("Email or password is incorrect.")
        }}
      />
      <p role="status" className="max-w-sm text-center text-sm text-muted-foreground">
        {message}
      </p>
    </div>
  )
}
