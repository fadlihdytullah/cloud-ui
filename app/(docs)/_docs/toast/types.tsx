"use client"

import { Button } from "@/components/ui/button"
import { toast, Toaster } from "@/components/ui/toast"

export default function ToastTypes() {
  return (
    <>
      <div className="flex flex-wrap justify-center gap-3">
        <Button variant="outline" onClick={() => toast.add({ title: "Settings saved", type: "success" })}>
          Success
        </Button>
        <Button
          variant="outline"
          onClick={() => toast.add({ title: "Usage at 80%", description: "You have $20 left this month.", type: "warning" })}
        >
          Warning
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            toast.add({
              title: "Deploy failed",
              description: "The build ran out of memory. Raise the limit and deploy again.",
              type: "error",
              priority: "high",
              // It asks the reader to act, so it stays long enough to read and act on.
              timeout: 10000,
            })
          }
        >
          Error
        </Button>
        <Button variant="outline" onClick={() => toast.add({ title: "Invite sent to nadia@harbor.example" })}>
          Neutral
        </Button>
      </div>
      {/* Once, in the root layout */}
      <Toaster />
    </>
  )
}
