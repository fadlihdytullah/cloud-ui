import type { ReactNode } from "react"
import { render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { AppLink as InertiaAppLink, useActivePath as useInertiaPath } from "@/registry/adapters/inertia/ui-router"
import { AppLink as NextAppLink, useActivePath as useNextPath } from "@/registry/adapters/next/ui-router"

const received = vi.hoisted(() => ({ inertia: {} as Record<string, unknown>, next: {} as Record<string, unknown> }))

vi.mock("@inertiajs/react", () => ({
  Link: ({ children, ...props }: { children: ReactNode; href: string }) => {
    received.inertia = props
    return <a href={props.href}>{children}</a>
  },
  usePage: () => ({ url: "/orders/42?tab=items#notes" }),
}))

vi.mock("next/link", () => ({
  default: ({ children, ...props }: { children: ReactNode; href: string }) => {
    received.next = props
    return <a href={props.href}>{children}</a>
  },
}))

vi.mock("next/navigation", () => ({ usePathname: () => "/orders/42" }))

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
