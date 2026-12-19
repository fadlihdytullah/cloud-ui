"use client"

import { useState } from "react"
import { CheckIcon, CopyIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"

const hook = "https://api.harbor.example/hooks/dpl_8f2c"

export default function InputGroupButton() {
  const [copied, setCopied] = useState(false)

  return (
    <InputGroup className="max-w-sm">
      <InputGroupInput aria-label="Deploy hook URL" readOnly value={hook} className="font-mono text-xs" />
      <InputGroupAddon align="end" className="pr-0.5">
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={copied ? "Copied" : "Copy URL"}
          onClick={() => navigator.clipboard.writeText(hook).then(() => setCopied(true))}
        >
          {copied ? <CheckIcon /> : <CopyIcon />}
        </Button>
      </InputGroupAddon>
    </InputGroup>
  )
}
