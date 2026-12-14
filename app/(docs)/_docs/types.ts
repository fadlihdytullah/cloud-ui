import type { ComponentType } from "react"

import type { PropRow } from "../doc"

export type ComponentDoc = {
  /** The smallest working composition, shown under Usage. */
  usage: string
  /** The first example is the page hero. Each slug is a file in this folder. */
  examples: { slug: string; title: string; description?: string; Component: ComponentType }[]
  api: { name: string; base?: string; rows: PropRow[] }[]
  dos: string[]
  donts: string[]
  accessibility: string[]
}
