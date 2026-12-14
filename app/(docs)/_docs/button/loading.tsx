"use client"

import { useState } from "react"
import { LoaderCircleIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function ButtonLoading() {
  const [saving, setSaving] = useState(false)
  const save = () => {
    setSaving(true)
    setTimeout(() => setSaving(false), 1500)
  }
  return (
    <Button variant="primary" disabled={saving} focusableWhenDisabled onClick={save}>
      {saving && <LoaderCircleIcon className="animate-spin" />}
      {saving ? "Saving" : "Save changes"}
    </Button>
  )
}
