import type { Metadata } from "next"
import type { ReactNode } from "react"

import "./globals.css"

export const metadata: Metadata = {
  title: "Cloud UI",
  description: "A shadcn registry on Base UI for Laravel Inertia and Next.js apps.",
}

const themeScript = `document.documentElement.classList.toggle("dark", (localStorage.getItem("theme") ?? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")) === "dark")`

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="[isolation:isolate]">{children}</body>
    </html>
  )
}
