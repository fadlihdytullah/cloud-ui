"use client"

import { useSyncExternalStore } from "react"

import { Pagination } from "@/components/ui/pagination"

// In an app the server reads ?page and passes it in; this docs page is static, so it reads the URL here.
const subscribe = (onChange: () => void) => (addEventListener("popstate", onChange), () => removeEventListener("popstate", onChange))
const currentPage = () => Number(new URLSearchParams(location.search).get("page")) || 5

export default function PaginationNumbered() {
  const page = useSyncExternalStore(subscribe, currentPage, () => 5)
  return <Pagination page={page} pageCount={24} href={(n) => `?page=${n}`} preserveScroll />
}
