"use client"

import { useState } from "react"

import { Checkbox, CheckboxGroup } from "@/components/ui/checkbox"

const regions = [
  { value: "sg", label: "Singapore" },
  { value: "fra", label: "Frankfurt" },
  { value: "iad", label: "North Virginia" },
]

export default function CheckboxParent() {
  const [value, setValue] = useState(["sg"])
  return (
    <CheckboxGroup aria-label="Deploy to" value={value} onValueChange={setValue} allValues={regions.map((region) => region.value)}>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Checkbox parent />
        All regions
      </label>
      {regions.map((region) => (
        <label key={region.value} className="flex items-center gap-2.5 pl-6.5 text-sm">
          <Checkbox value={region.value} />
          {region.label}
        </label>
      ))}
    </CheckboxGroup>
  )
}
