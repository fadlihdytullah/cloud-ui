"use client"

import { useState } from "react"

import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"

type Region = { value: string; label: string }

const regions: Region[] = [
  { value: "sg", label: "Singapore" },
  { value: "syd", label: "Sydney" },
  { value: "fra", label: "Frankfurt" },
  { value: "ams", label: "Amsterdam" },
  { value: "iad", label: "North Virginia" },
  { value: "sfo", label: "San Francisco" },
]

export default function ComboboxControlled() {
  const [region, setRegion] = useState<Region | null>(regions[0])
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>Region</FieldLabel>
      <Combobox items={regions} value={region} onValueChange={setRegion}>
        <ComboboxInput placeholder="Search regions" />
        <ComboboxContent>
          <ComboboxEmpty>No region matches.</ComboboxEmpty>
          <ComboboxList>
            {(item: Region) => (
              <ComboboxItem key={item.value} value={item}>
                {item.label}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <FieldDescription>{region ? `Deploys go to ${region.label}.` : "Pick where new deploys run."}</FieldDescription>
    </Field>
  )
}
