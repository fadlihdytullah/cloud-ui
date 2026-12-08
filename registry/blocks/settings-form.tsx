"use client"

import { useRef, useState, type ComponentProps, type ReactNode } from "react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const isNextRedirect = (reason: unknown) =>
  String((reason as { digest?: unknown } | null)?.digest).startsWith("NEXT_REDIRECT")

function SettingsSection({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent className="flex flex-col gap-4">{children}</CardContent>
    </Card>
  )
}

type SettingsFormProps = Omit<ComponentProps<"form">, "onSubmit"> & {
  dirty: boolean
  saving?: boolean
  error?: string
  onSave: () => void
  onCancel: () => void
}

function SettingsForm({ dirty, saving, error, onSave, onCancel, className, children, ...props }: SettingsFormProps) {
  return (
    <form
      method="post"
      {...props}
      className={cn("flex flex-col gap-4", className)}
      onSubmit={(event) => {
        event.preventDefault()
        if (dirty && !saving) onSave()
      }}
    >
      {children}
      {dirty && (
        <div data-slot="save-bar" role="region" aria-label="Unsaved changes" className="dark sticky bottom-4 z-10">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-lg border bg-popover px-4 py-3 text-sm text-popover-foreground shadow-lg">
            {error ? (
              <p role="alert" className="text-destructive">
                {error}
              </p>
            ) : (
              <p>You have unsaved changes.</p>
            )}
            <div className="ml-auto flex gap-2">
              <Button variant="ghost" size="sm" disabled={saving} onClick={onCancel}>
                Cancel
              </Button>
              <Button type="submit" size="sm" disabled={saving}>
                {saving ? "Saving…" : "Save changes"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </form>
  )
}

function useSettingsForm<Values extends Record<string, unknown>>(
  initial: Values,
  save: (values: Values) => Promise<unknown>
) {
  const [saved, setSaved] = useState(initial)
  const [values, setValues] = useState(initial)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string>()
  const busy = useRef(false)
  const dirty = Object.keys(values).some((key) => !Object.is(values[key], saved[key]))
  if (error && !dirty && !saving) setError(undefined)

  return {
    values,
    saving,
    error,
    dirty,
    set<Key extends keyof Values>(key: Key, value: Values[Key]) {
      setValues((current) => ({ ...current, [key]: value }))
    },
    cancel() {
      setValues(saved)
      setError(undefined)
    },
    async save() {
      if (busy.current) return
      busy.current = true
      setSaving(true)
      setError(undefined)
      try {
        await save(values)
        setSaved(values)
      } catch (reason) {
        if (isNextRedirect(reason)) return setSaved(values)
        const readable =
          reason instanceof Error && !(reason instanceof TypeError) && !("digest" in reason) && reason.message
        setError(readable || "Changes could not be saved. Try again.")
      } finally {
        busy.current = false
        setSaving(false)
      }
    },
  }
}

export { SettingsForm, SettingsSection, useSettingsForm }
