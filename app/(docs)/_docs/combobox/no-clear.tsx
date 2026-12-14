"use client"

import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox"
import { Field, FieldLabel } from "@/components/ui/field"

const runtimes = ["Node.js 22", "Node.js 20", "Python 3.13", "Python 3.12", "PHP 8.4", "Go 1.24", "Ruby 3.4"]

export default function ComboboxNoClear() {
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>Runtime</FieldLabel>
      <Combobox items={runtimes} defaultValue="Node.js 22">
        <ComboboxInput showClear={false} />
        <ComboboxContent>
          <ComboboxEmpty>No runtime matches.</ComboboxEmpty>
          <ComboboxList>
            {(runtime: string) => (
              <ComboboxItem key={runtime} value={runtime}>
                {runtime}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  )
}
