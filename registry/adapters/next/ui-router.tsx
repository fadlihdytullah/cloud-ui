"use client"

import type { ComponentProps } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"

export type AppLinkProps = Omit<ComponentProps<typeof Link>, "href"> & { href: string; preserveScroll?: boolean }

export function AppLink({ preserveScroll, ...props }: AppLinkProps) {
  return <Link scroll={preserveScroll ? false : undefined} {...props} />
}

export function useActivePath(): string {
  return usePathname()
}

export function useNavigate() {
  const router = useRouter()
  return (href: string, options?: { preserveScroll?: boolean }) =>
    router.push(href, { scroll: !options?.preserveScroll })
}
