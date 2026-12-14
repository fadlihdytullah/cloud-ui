"use client"

import { CreditCardIcon, SettingsIcon } from "lucide-react"

import { toast, Toaster } from "@/components/ui/toast"
import { UserMenu } from "@/registry/blocks/user-menu"

export const previewUser = { name: "Rani Wulandari", email: "rani@harbor.example" }

export const previewUserItems = [
  { label: "Account settings", href: "/blocks/user-menu#settings", icon: <SettingsIcon /> },
  { label: "Billing", href: "/blocks/user-menu#billing", icon: <CreditCardIcon /> },
]

const signOut = () => toast.add({ title: "Signed out (preview only)" })

export function UserMenuPreview() {
  return (
    <div className="grid min-h-dvh place-items-center bg-frame p-6">
      <div className="grid w-full max-w-2xl gap-6 sm:grid-cols-2">
        <section className="flex flex-col gap-2">
          <h2 className="text-xs font-medium text-muted-foreground">Sidebar footer</h2>
          <div className="flex h-64 flex-col justify-end rounded-xl border bg-frame p-2">
            <div className="border-t pt-2">
              <UserMenu user={previewUser} items={previewUserItems} onSignOut={signOut} />
            </div>
          </div>
        </section>
        <section className="flex flex-col gap-2">
          <h2 className="text-xs font-medium text-muted-foreground">Top bar</h2>
          <div className="flex h-64 flex-col rounded-xl border bg-frame p-2">
            <div className="flex h-10 items-center justify-end">
              <UserMenu variant="avatar" user={previewUser} items={previewUserItems} onSignOut={signOut} />
            </div>
          </div>
        </section>
      </div>
      <Toaster />
    </div>
  )
}
