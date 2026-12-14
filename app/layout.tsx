import type { Metadata } from "next"
import type { ReactNode } from "react"

import { TooltipProvider } from "@/components/ui/tooltip"

import "./globals.css"

export const metadata: Metadata = {
  title: "Cloud UI",
  description: "A shadcn registry on Base UI for Laravel Inertia and Next.js apps.",
}

const themeScript = `const root = document.documentElement
root.classList.toggle("dark", (localStorage.getItem("theme") ?? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")) === "dark")
if (self !== top) root.dataset.embed = ""
addEventListener("storage", (event) => event.key === "theme" && root.classList.toggle("dark", event.newValue === "dark"))`

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="[isolation:isolate]">
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  )
}
