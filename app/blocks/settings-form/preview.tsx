"use client"

import { useState } from "react"

import { SettingsForm, SettingsSection, useSettingsForm } from "@/registry/blocks/settings-form"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"

export function SettingsPreview() {
  const [failing, setFailing] = useState(false)
  const form = useSettingsForm(
    { name: "Harbor & Pine", billingEmail: "accounts@harborandpine.example", weeklySummary: true },
    async () => {
      await new Promise((done) => setTimeout(done, 900))
      if (failing) throw new Error("The server rejected the change. Your edits are still here.")
    }
  )

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-4 px-4 py-8">
      <h1 className="text-xl font-semibold tracking-tight">Workspace settings</h1>
      <label className="flex items-center gap-2 text-sm text-muted-foreground">
        <Switch checked={failing} onCheckedChange={setFailing} />
        Preview: make the next save fail
      </label>
      <SettingsForm
        dirty={form.dirty}
        saving={form.saving}
        error={form.error}
        onSave={form.save}
        onCancel={form.cancel}
      >
        <SettingsSection title="Workspace" description="Shown on invoices and in emails to your team.">
          <label className="flex flex-col gap-1.5 text-sm font-medium">
            Workspace name
            <Input required value={form.values.name} onChange={(event) => form.set("name", event.target.value)} />
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-medium">
            Billing email
            <Input
              type="email"
              required
              value={form.values.billingEmail}
              onChange={(event) => form.set("billingEmail", event.target.value)}
            />
          </label>
        </SettingsSection>
        <SettingsSection title="Notifications">
          <label className="flex items-center justify-between gap-4 text-sm font-medium">
            Send a weekly summary
            <Switch
              checked={form.values.weeklySummary}
              onCheckedChange={(checked) => form.set("weeklySummary", checked)}
            />
          </label>
        </SettingsSection>
      </SettingsForm>
    </div>
  )
}
