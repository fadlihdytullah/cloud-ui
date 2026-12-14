"use client"

import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox"
import { Field, FieldLabel } from "@/components/ui/field"

const customers = [
  { value: "harbor", label: "Harbor & Pine" },
  { value: "meridian", label: "Meridian Seed Cooperative" },
  { value: "oru", label: "Oru Studio" },
  { value: "quill", label: "Quill Freight" },
  { value: "tanjung", label: "Tanjung Logistics" },
]

export default function ComboboxField() {
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>Customer</FieldLabel>
      <Combobox items={customers}>
        <ComboboxInput placeholder="Search customers" />
        <ComboboxContent>
          <ComboboxEmpty>No customer matches.</ComboboxEmpty>
          <ComboboxList>
            {(customer: (typeof customers)[number]) => (
              <ComboboxItem key={customer.value} value={customer}>
                {customer.label}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  )
}
