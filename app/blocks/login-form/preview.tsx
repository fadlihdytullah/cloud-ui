"use client"

import { useState } from "react"

import { LoginForm } from "@/registry/blocks/login-form"

export function LoginPreview() {
  const [error, setError] = useState<string>()
  const [signedIn, setSignedIn] = useState<string>()

  return (
    <div className="flex flex-col items-center gap-3 px-4 py-16">
      <LoginForm
        description="Use your Harbor & Pine work account."
        forgotPasswordHref="/blocks/login-form"
        error={error}
        onSubmit={async ({ email, password }) => {
          setError(undefined)
          setSignedIn(undefined)
          await new Promise((done) => setTimeout(done, 900))
          if (password === "demo") setSignedIn(email)
          else setError("Email or password is incorrect.")
        }}
      />
      <p role="status" className="max-w-sm text-center text-sm text-muted-foreground">
        {signedIn ? `Signed in as ${signedIn} (preview only).` : "Preview: the password “demo” signs in, any other fails."}
      </p>
    </div>
  )
}
