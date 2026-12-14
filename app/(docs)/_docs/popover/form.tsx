import { Button } from "@/components/ui/button"
import { Field, FieldLabel } from "@/components/ui/field"
import { Popover, PopoverClose, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from "@/components/ui/popover"
import { Textarea } from "@/components/ui/textarea"

export default function PopoverForm() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>Feedback</PopoverTrigger>
      <PopoverContent>
        <div className="flex flex-col gap-0.5">
          <PopoverTitle>Send feedback</PopoverTitle>
          <PopoverDescription>The team reads every message.</PopoverDescription>
        </div>
        <Field>
          <FieldLabel className="sr-only">Message</FieldLabel>
          <Textarea placeholder="The deploy log is hard to search…" />
        </Field>
        <div className="flex justify-end gap-2">
          <PopoverClose render={<Button variant="ghost" />}>Cancel</PopoverClose>
          <PopoverClose render={<Button variant="primary" />}>Send</PopoverClose>
        </div>
      </PopoverContent>
    </Popover>
  )
}
