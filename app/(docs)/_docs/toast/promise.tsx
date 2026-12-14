"use client"

import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"

const createBackup = () => new Promise<string>((resolve) => setTimeout(() => resolve("2.4 GB"), 1500))

export default function ToastPromise() {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast.promise(createBackup(), {
          loading: "Creating backup",
          success: (size) => ({ title: "Backup ready", description: `${size}, kept for 7 days.`, type: "success" }),
          error: { title: "Backup failed", type: "error" },
        })
      }
    >
      Create backup
    </Button>
  )
}
