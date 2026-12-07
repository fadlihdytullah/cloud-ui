"use client"

import type { ComponentProps } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

export type AppLinkProps = Omit<ComponentProps<typeof Link>, "href"> & { href: string }

export function AppLink(props: AppLinkProps) {
  return <Link {...props} />
}

export function useActivePath(): string {
  return usePathname()
}
