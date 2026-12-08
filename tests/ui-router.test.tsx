import type { ReactNode } from "react"
import { render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import {
  AppLink as InertiaAppLink,
  useActivePath as useInertiaPath,
  useNavigate as useInertiaNavigate,
} from "@/registry/adapters/inertia/ui-router"
import {
  AppLink as NextAppLink,
  useActivePath as useNextPath,
  useNavigate as useNextNavigate,
} from "@/registry/adapters/next/ui-router"

const received = vi.hoisted(() => ({ inertia: {} as Record<string, unknown>, next: {} as Record<string, unknown> }))
const visit = vi.hoisted(() => vi.fn())
const push = vi.hoisted(() => vi.fn())

vi.mock("@inertiajs/react", () => ({
  Link: ({ children, ...props }: { children: ReactNode; href: string }) => {
    received.inertia = props
    return <a href={props.href}>{children}</a>
  },
  usePage: () => ({ url: "/orders/42?tab=items#notes" }),
  router: { visit },
}))

vi.mock("next/link", () => ({
  default: ({ children, ...props }: { children: ReactNode; href: string }) => {
    received.next = props
    return <a href={props.href}>{children}</a>
  },
}))

vi.mock("next/navigation", () => ({ usePathname: () => "/orders/42", useRouter: () => ({ push }) }))

function Path({ usePath }: { usePath: () => string }) {
  return <output>{usePath()}</output>
}

describe("ui-router", () => {
  it("passes Inertia props through", () => {
    render(
      <InertiaAppLink href="/orders" preserveScroll method="post">
        Retry
      </InertiaAppLink>
    )
    expect(received.inertia).toMatchObject({ href: "/orders", preserveScroll: true, method: "post" })
  })

  it("passes Next.js props through", () => {
    render(
      <NextAppLink href="/orders" prefetch={false} replace>
        Orders
      </NextAppLink>
    )
    expect(received.next).toMatchObject({ href: "/orders", prefetch: false, replace: true })
  })

  it("keeps the scroll position when asked, in both adapters", () => {
    render(
      <NextAppLink href="/orders" preserveScroll>
        Orders
      </NextAppLink>
    )
    expect(received.next).toMatchObject({ scroll: false })

    render(
      <InertiaAppLink href="/orders" preserveScroll>
        Sorted orders
      </InertiaAppLink>
    )
    expect(received.inertia).toMatchObject({ preserveScroll: true, preserveState: true })

    function Go() {
      const inertia = useInertiaNavigate()
      const next = useNextNavigate()
      inertia("/orders?page=2", { preserveScroll: true })
      next("/orders?page=2", { preserveScroll: true })
      return null
    }
    render(<Go />)
    expect(visit).toHaveBeenCalledWith("/orders?page=2", { preserveScroll: true, preserveState: true })
    expect(push).toHaveBeenCalledWith("/orders?page=2", { scroll: false })
  })

  it("returns the active path without query or hash in both adapters", () => {
    render(
      <>
        <Path usePath={useInertiaPath} />
        <Path usePath={useNextPath} />
      </>
    )
    expect(screen.getAllByRole("status").map((node) => node.textContent)).toEqual(["/orders/42", "/orders/42"])
  })
})
