"use client"

import { useState } from "react"

import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Switch } from "@/components/ui/switch"

export default function SwitchControlled() {
  const [paused, setPaused] = useState(false)
  return (
    <Field className="w-full max-w-sm">
      <FieldLabel className="flex items-center gap-3">
        <Switch checked={paused} onCheckedChange={setPaused} />
        Pause scheduled jobs
      </FieldLabel>
      <FieldDescription className="pl-11">{paused ? "Jobs are paused. Nothing runs until you turn this off." : "Jobs run on their schedule."}</FieldDescription>
    </Field>
  )
}
