import type { ComponentProps } from "react"
import { Link, usePage } from "@inertiajs/react"

export type AppLinkProps = Omit<ComponentProps<typeof Link>, "href"> & { href: string }

export function AppLink(props: AppLinkProps) {
  return <Link {...props} />
}

export function useActivePath(): string {
  return usePage().url.split(/[?#]/)[0]
}
