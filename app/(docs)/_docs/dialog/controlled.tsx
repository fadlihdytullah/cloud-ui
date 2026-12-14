"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function DialogControlled() {
  const [open, setOpen] = useState(false)
  const [saving, setSaving] = useState(false)

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    setSaving(true)
    setTimeout(() => {
      setSaving(false)
      setOpen(false)
    }, 1000)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="primary" />}>Invite member</DialogTrigger>
      <DialogContent>
        <form onSubmit={submit} className="contents">
          <DialogHeader>
            <DialogTitle>Invite member</DialogTitle>
            <DialogDescription>They get an email with a link to join.</DialogDescription>
          </DialogHeader>
          <Field>
            <FieldLabel>Email</FieldLabel>
            <Input type="email" required autoComplete="off" placeholder="nadia@example.com" />
          </Field>
          <DialogFooter>
            <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
            <Button type="submit" variant="primary" disabled={saving}>
              {saving ? "Sending" : "Send invite"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
