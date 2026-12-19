"use client"

import { useState } from "react"

import { SettingsForm, SettingsRow, SettingsSection, useSettingsForm } from "@/registry/blocks/settings-form"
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
    <div className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-10">
      <h1 className="text-xl font-semibold tracking-tight">Workspace settings</h1>
      <label className="flex items-center gap-2.5 self-start rounded-lg bg-foreground/5 px-3 py-2 text-xs text-muted-foreground">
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
          <SettingsRow label="Workspace name" error="Enter a workspace name.">
            <Input
              required
              className="sm:w-64"
              value={form.values.name}
              onChange={(event) => form.set("name", event.target.value)}
            />
          </SettingsRow>
          <SettingsRow label="Billing email" description="Receipts and payment problems go here." error="Enter an email such as accounts@company.example.">
            <Input
              type="email"
              required
              className="sm:w-64"
              value={form.values.billingEmail}
              onChange={(event) => form.set("billingEmail", event.target.value)}
            />
          </SettingsRow>
        </SettingsSection>
        <SettingsSection title="Notifications">
          <SettingsRow label="Weekly summary" description="Every Monday morning.">
            <Switch
              aria-label="Weekly summary"
              checked={form.values.weeklySummary}
              onCheckedChange={(checked) => form.set("weeklySummary", checked)}
            />
          </SettingsRow>
        </SettingsSection>
      </SettingsForm>
    </div>
  )
}
