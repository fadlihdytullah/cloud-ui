"use client"

import { CodeIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

import { CopyButton } from "../../copy-button"

export function ChartCode({ title, path, code, html }: { title: string; path: string; code: string; html: string }) {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="ghost" size="sm" />}>
        <CodeIcon />
        View code
      </DialogTrigger>
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{path}</DialogDescription>
        </DialogHeader>
        <div className="relative overflow-hidden rounded-lg border bg-frame">
          <CopyButton text={code} className="absolute top-2 right-2 z-10" />
          <div className="[&_pre]:max-h-[60dvh]" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </DialogContent>
    </Dialog>
  )
}
