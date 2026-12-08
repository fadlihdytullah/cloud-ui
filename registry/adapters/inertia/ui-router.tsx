import type { ComponentProps } from "react"
import { Link, router, usePage } from "@inertiajs/react"

export type AppLinkProps = Omit<ComponentProps<typeof Link>, "href"> & { href: string }

export function AppLink(props: AppLinkProps) {
  return <Link preserveState={props.preserveScroll === true ? true : undefined} {...props} />
}

export function useActivePath(): string {
  return usePage().url.split(/[?#]/)[0]
}

export function useNavigate() {
  return (href: string, options?: { preserveScroll?: boolean }) =>
    router.visit(href, { preserveScroll: options?.preserveScroll, preserveState: options?.preserveScroll })
}
