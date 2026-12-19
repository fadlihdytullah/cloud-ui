"use client"

import { useId, useRef, useState, type ReactNode } from "react"
import { Form } from "@base-ui/react/form"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { Item, ItemActions, ItemContent } from "@/components/ui/item"
import { Spinner } from "@/components/ui/spinner"

const isNextRedirect = (reason: unknown) =>
  String((reason as { digest?: unknown } | null)?.digest).startsWith("NEXT_REDIRECT")

function SettingsSection({ title, description, children }: { title?: string; description?: string; children: ReactNode }) {
  const id = useId()
  return (
    <Card variant="framed" role={title ? "region" : undefined} aria-labelledby={title ? id : undefined}>
      {(title || description) && (
        <CardHeader>
          <CardTitle id={id} role="heading" aria-level={2}>
            {title}
          </CardTitle>
          {description && <CardDescription>{description}</CardDescription>}
        </CardHeader>
      )}
      <CardContent>{children}</CardContent>
    </Card>
  )
}

// A Field around the row wires the label and description to the control (Input, Select, Switch) for screen readers.
// `error` shows under the label when the control fails its constraints (required, pattern); without it the browser's message shows.
function SettingsRow({ label, description, error, children }: { label: ReactNode; description?: ReactNode; error?: ReactNode; children: ReactNode }) {
  return (
    <Item data-slot="settings-row" className="gap-x-6">
      <Field className="contents">
        <ItemContent>
          <FieldLabel>{label}</FieldLabel>
          {description && <FieldDescription>{description}</FieldDescription>}
          <FieldError>{error}</FieldError>
        </ItemContent>
        <ItemActions className="max-sm:grow">{children}</ItemActions>
      </Field>
    </Item>
  )
}

type SettingsFormProps = Omit<Form.Props, "onSubmit" | "className"> & {
  className?: string
  dirty: boolean
  saving?: boolean
  error?: string
  onSave: () => void
  onCancel: () => void
}

function SettingsForm({ dirty, saving, error, onSave, onCancel, className, children, ...props }: SettingsFormProps) {
  return (
    <Form
      method="post"
      {...props}
      className={cn("flex flex-col gap-8", className)}
      onSubmit={(event) => {
        event.preventDefault()
        if (dirty && !saving) onSave()
      }}
    >
      {children}
      {dirty && (
        <div data-slot="save-bar" role="region" aria-label="Unsaved changes" className="dark sticky bottom-4 z-10">
          <div className="mx-auto flex w-full max-w-xl flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border bg-popover py-2 pr-2 pl-4 text-sm text-popover-foreground shadow-lg">
            {error ? (
              <p role="alert" className="flex items-center gap-2 text-destructive">
                <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-destructive" />
                {error}
              </p>
            ) : (
              <p className="flex items-center gap-2">
                <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-warning" />
                Unsaved changes
              </p>
            )}
            <div className="ml-auto flex gap-1.5">
              <Button variant="ghost" disabled={saving} onClick={onCancel}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" disabled={saving}>
                {saving && <Spinner aria-hidden />}
                {saving ? "Saving…" : "Save changes"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </Form>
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

export { SettingsForm, SettingsRow, SettingsSection, useSettingsForm }
