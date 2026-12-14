import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Textarea } from "@/components/ui/textarea"

export default function SheetForm() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="primary" />}>New environment variable</SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>New environment variable</SheetTitle>
          <SheetDescription>Applies from the next deploy.</SheetDescription>
        </SheetHeader>
        <div className="flex flex-col gap-4 px-4">
          <Field>
            <FieldLabel>Key</FieldLabel>
            <Input placeholder="DATABASE_URL" autoComplete="off" />
          </Field>
          <Field>
            <FieldLabel>Value</FieldLabel>
            <Textarea placeholder="postgres://…" />
            <FieldDescription>Encrypted at rest. Only shown once.</FieldDescription>
          </Field>
        </div>
        <SheetFooter>
          <SheetClose render={<Button variant="ghost" />}>Cancel</SheetClose>
          <SheetClose render={<Button variant="primary" />}>Add variable</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
