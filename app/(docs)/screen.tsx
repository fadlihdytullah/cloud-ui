"use client"

import { useState } from "react"
import { ExternalLinkIcon, MonitorIcon, RotateCwIcon, SmartphoneIcon, TabletIcon } from "lucide-react"

import { AppLink } from "@/lib/ui-router"
import { cn } from "@/lib/utils"
import { Button, buttonVariants } from "@/components/ui/button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

const widths = { desktop: "100%", tablet: "768px", mobile: "390px" }
type Size = keyof typeof widths

/** A page of this site, live in a framed iframe, so breakpoints, drawers and dialogs behave as in the app. */
export function Screen({ src, title }: { src: string; title: string }) {
  const [size, setSize] = useState<Size>("desktop")
  const [load, setLoad] = useState(0)

  return (
    <div className="overflow-hidden rounded-xl border bg-frame">
      <div className="flex h-10 items-center gap-2 border-b px-2">
        <p className="flex h-6 min-w-0 flex-1 items-center truncate rounded-md bg-foreground/5 px-2.5 font-mono text-xs text-muted-foreground">
          {src}
        </p>
        <ToggleGroup aria-label="Screen size" value={[size]} onValueChange={(value) => value[0] && setSize(value[0] as Size)} className="max-md:hidden">
          <ToggleGroupItem value="desktop" aria-label="Desktop" className="px-1.5">
            <MonitorIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="tablet" aria-label="Tablet" className="px-1.5">
            <TabletIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="mobile" aria-label="Mobile" className="px-1.5">
            <SmartphoneIcon />
          </ToggleGroupItem>
        </ToggleGroup>
        <Button variant="ghost" size="icon-sm" aria-label="Reload preview" onClick={() => setLoad((count) => count + 1)}>
          <RotateCwIcon />
        </Button>
        <AppLink href={src} target="_blank" aria-label="Open in a new tab" className={buttonVariants({ variant: "ghost", size: "icon-sm" })}>
          <ExternalLinkIcon />
        </AppLink>
      </div>
      <div className="bg-dots flex justify-center">
        <iframe
          key={load}
          src={src}
          title={`${title} preview`}
          style={{ width: widths[size] }}
          className={cn("h-[min(46rem,75dvh)] max-w-full bg-background", size !== "desktop" && "border-x")}
        />
      </div>
    </div>
  )
}
