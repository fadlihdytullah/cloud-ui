"use client"

import { useState } from "react"
import { CodeIcon, ExternalLinkIcon, TerminalIcon, EyeIcon, MonitorIcon, RotateCwIcon, SmartphoneIcon, TabletIcon } from "lucide-react"

import { AppLink } from "@/lib/ui-router"
import { cn } from "@/lib/utils"
import { Button, buttonVariants } from "@/components/ui/button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

import { CodeFiles, type CodeFile } from "./code-files"
import { CopyText } from "./copy-button"

const widths = { desktop: "100%", tablet: "768px", mobile: "390px" }
type Size = keyof typeof widths

/** A page of this site, live in a framed iframe, so breakpoints, drawers and dialogs behave as in the app. `files` adds a Code view; `install` a copy-on-click command. */
export function Screen({ src, title, files, install }: { src: string; title: string; files?: CodeFile[]; install?: string }) {
  const [size, setSize] = useState<Size>("desktop")
  const [view, setView] = useState<"preview" | "code">("preview")
  const [load, setLoad] = useState(0)

  return (
    <div className="overflow-hidden rounded-xl border bg-frame">
      <div className="flex h-10 items-center gap-2 border-b px-2">
        {files?.length ? (
          <ToggleGroup aria-label="View" value={[view]} onValueChange={(value) => value[0] && setView(value[0] as "preview" | "code")}>
            <ToggleGroupItem value="preview">
              <EyeIcon />
              Preview
            </ToggleGroupItem>
            <ToggleGroupItem value="code">
              <CodeIcon />
              Code
            </ToggleGroupItem>
          </ToggleGroup>
        ) : null}
        <p className="flex h-6 min-w-0 flex-1 items-center truncate rounded-md bg-foreground/5 px-2.5 font-mono text-xs text-muted-foreground">
          {src}
        </p>
        <ToggleGroup aria-label="Screen size" value={[size]} onValueChange={(value) => value[0] && setSize(value[0] as Size)} className={cn("max-md:hidden", view === "code" && "invisible")}>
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
        {install && (
          <CopyText text={install} className="max-lg:hidden">
            <TerminalIcon />
            <span className="max-w-72 truncate font-mono">{install}</span>
          </CopyText>
        )}
        <Button variant="ghost" size="icon-sm" aria-label="Reload preview" onClick={() => setLoad((count) => count + 1)}>
          <RotateCwIcon />
        </Button>
        <AppLink href={src} target="_blank" aria-label="Open in a new tab" className={buttonVariants({ variant: "ghost", size: "icon-sm" })}>
          <ExternalLinkIcon />
        </AppLink>
      </div>
      {view === "code" ? (
        <div className="h-[min(46rem,75dvh)]">
          <CodeFiles files={files!} />
        </div>
      ) : (
      <div className="bg-dots flex justify-center">
        <iframe
          key={load}
          src={src}
          title={`${title} preview`}
          style={{ width: widths[size] }}
          className={cn("h-[min(46rem,75dvh)] max-w-full bg-background", size !== "desktop" && "border-x")}
        />
      </div>
      )}
    </div>
  )
}
