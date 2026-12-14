import { Skeleton } from "@/components/ui/skeleton"

export default function SkeletonRow() {
  return (
    <div role="status" aria-label="Loading customer" className="flex w-full max-w-sm items-center gap-3">
      <Skeleton className="size-9 rounded-full" />
      <div className="flex flex-1 flex-col gap-2">
        <Skeleton className="h-3.5 w-2/3" />
        <Skeleton className="h-3 w-1/3" />
      </div>
    </div>
  )
}
