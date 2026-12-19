"use client"

import type { ReactNode } from "react"
import { ChevronsUpDownIcon, LogOutIcon } from "lucide-react"

import { AppLink } from "@/lib/ui-router"
import { Avatar, AvatarFallback, AvatarImage, initials } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuLinkItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

type UserMenuUser = { name: string; email?: string; avatar?: string }
type UserMenuItem = { label: string; href: string; icon?: ReactNode }

type UserMenuProps = {
  user: UserMenuUser
  items?: UserMenuItem[]
  /** Laravel: `() => router.post(logout())`. Next.js: call your sign-out server action. Leave it out to hide Sign out. */
  onSignOut?: () => void
  /** row: avatar, name and email, for the sidebar footer. avatar: the avatar alone, for a top bar. */
  variant?: "row" | "avatar"
}

function UserAvatar({ user, className }: { user: UserMenuUser; className?: string }) {
  return (
    <Avatar className={className}>
      {user.avatar && <AvatarImage src={user.avatar} alt="" />}
      <AvatarFallback aria-hidden>{initials(user.name)}</AvatarFallback>
    </Avatar>
  )
}

function UserMenu({ user, items = [], onSignOut, variant = "row" }: UserMenuProps) {
  const row = variant === "row"

  return (
    <DropdownMenu>
      {row ? (
        <DropdownMenuTrigger
          render={<Button variant="ghost" className="h-auto w-full justify-start gap-2.5 p-1.5 text-left font-normal active:scale-100 data-popup-open:bg-pressed" />}
        >
          <UserAvatar user={user} className="size-7" />
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="truncate text-sm font-medium">{user.name}</span>
            {user.email && <span className="truncate text-xs text-muted-foreground">{user.email}</span>}
          </span>
          <ChevronsUpDownIcon aria-hidden className="text-muted-foreground" />
        </DropdownMenuTrigger>
      ) : (
        <DropdownMenuTrigger render={<Button variant="ghost" size="icon" className="rounded-full" />} aria-label={`Account: ${user.name}`}>
          <UserAvatar user={user} className="size-6 text-[10px]" />
        </DropdownMenuTrigger>
      )}
      <DropdownMenuContent side={row ? "top" : "bottom"} align={row ? "start" : "end"} className={row ? "w-(--anchor-width)" : "w-60"}>
        {!row && (
          <DropdownMenuGroup>
            <DropdownMenuLabel className="flex flex-col gap-0.5 pb-2 font-normal">
              <span className="truncate text-sm font-medium text-foreground">{user.name}</span>
              {user.email && <span className="truncate">{user.email}</span>}
            </DropdownMenuLabel>
          </DropdownMenuGroup>
        )}
        {!row && (items.length > 0 || onSignOut) && <DropdownMenuSeparator />}
        {items.map((item) => (
          <DropdownMenuLinkItem key={item.href} render={<AppLink href={item.href} />}>
            {item.icon}
            {item.label}
          </DropdownMenuLinkItem>
        ))}
        {items.length > 0 && onSignOut && <DropdownMenuSeparator />}
        {onSignOut && (
          <DropdownMenuItem onClick={onSignOut}>
            <LogOutIcon />
            Sign out
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export { UserMenu, type UserMenuItem, type UserMenuUser }
