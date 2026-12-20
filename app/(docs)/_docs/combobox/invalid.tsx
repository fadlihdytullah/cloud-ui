"use client"

import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"

const warehouses = ["Jakarta Barat", "Surabaya", "Medan", "Makassar"]

export default function ComboboxInvalid() {
  return (
    <Field invalid className="w-full max-w-xs">
      <FieldLabel>Ship from</FieldLabel>
      <Combobox items={warehouses}>
        <ComboboxInput placeholder="Search warehouses" />
        <ComboboxContent>
          <ComboboxEmpty>No warehouse matches.</ComboboxEmpty>
          <ComboboxList>
            {(warehouse: string) => (
              <ComboboxItem key={warehouse} value={warehouse}>
                {warehouse}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <FieldError match>Pick the warehouse this order ships from.</FieldError>
    </Field>
  )
}
