import type { ReactNode } from "react"

import pkg from "@/package.json"

import { DocsFrame } from "./docs-frame"
import { nav } from "./nav"

export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <DocsFrame nav={nav} version={pkg.version}>
      {children}
    </DocsFrame>
  )
}
