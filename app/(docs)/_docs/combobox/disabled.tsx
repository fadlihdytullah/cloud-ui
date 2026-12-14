"use client"

import { Combobox, ComboboxContent, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"

const owners = ["Rani Wulandari", "Nadia Rahma", "Bima Santoso"]

export default function ComboboxDisabled() {
  return (
    <Field disabled className="w-full max-w-xs">
      <FieldLabel>Owner</FieldLabel>
      <Combobox items={owners} defaultValue="Rani Wulandari" disabled>
        <ComboboxInput />
        <ComboboxContent>
          <ComboboxList>
            {(owner: string) => (
              <ComboboxItem key={owner} value={owner}>
                {owner}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <FieldDescription>Only an admin can transfer the project.</FieldDescription>
    </Field>
  )
}
