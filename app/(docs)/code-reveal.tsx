"use client"

import { useState, type ReactNode } from "react"
import { ChevronDownIcon, ChevronUpIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

import { CopyButton } from "./copy-button"

/** The code under an example: a faded peek with "View code", then the full listing. */
export function CodeReveal({ code, children }: { code: string; children: ReactNode }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="relative border-t bg-frame">
      <div inert={!open} className={open ? undefined : "max-h-24 overflow-hidden opacity-60 blur-[0.5px]"}>
        {children}
      </div>
      {open ? (
        <div className="absolute top-1.5 right-1.5 flex items-center gap-0.5 rounded-md bg-frame">
          <CopyButton text={code} />
          <Button variant="ghost" size="icon-sm" aria-label="Hide code" onClick={() => setOpen(false)}>
            <ChevronUpIcon />
          </Button>
        </div>
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-linear-to-b from-frame/10 via-frame/85 to-frame">
          <Button variant="outline" size="sm" aria-expanded={false} onClick={() => setOpen(true)} className="bg-background shadow-sm hover:bg-background">
            <ChevronDownIcon />
            View code
          </Button>
        </div>
      )}
    </div>
  )
}
